/* eslint-disable @typescript-eslint/no-require-imports -- CommonJS test loads ts-node. */
require("reflect-metadata");
const test = require("node:test");
const assert = require("node:assert/strict");
const jwt = require("jsonwebtoken");
const bcrypt = require("bcryptjs");
const { createHash } = require("node:crypto");
const { AuthService } = require("../server/modules/admin/auth/auth.service");
const { createUid, withUidRetry } = require("../server/common/uid");

const secret = "test-secret-that-is-longer-than-32-characters";
const config = { get: () => secret };
const admin = {
  uid: "admin-uid",
  type: "SUPER_ADMIN",
  status: "ACTIVE",
  deleted_at: null,
};
const activeSession = {
  uid: "session-uid",
  platform_admin_uid: admin.uid,
  platform_admin: admin,
  revoked_at: null,
  expires_at: new Date(Date.now() + 60000),
};

test("access authentication rejects revoked sessions", async () => {
  const prisma = {
    admin_session: {
      findUnique: async () => ({ ...activeSession, revoked_at: new Date() }),
    },
  };
  const service = new AuthService(prisma, config);
  const token = jwt.sign({ sid: activeSession.uid }, secret, {
    subject: admin.uid,
    expiresIn: "1m",
  });
  await assert.rejects(service.authenticate(token), { status: 401 });
});

test("access authentication checks session owner and active admin", async () => {
  const prisma = { admin_session: { findUnique: async () => activeSession } };
  const service = new AuthService(prisma, config);
  const valid = jwt.sign({ sid: activeSession.uid }, secret, {
    subject: admin.uid,
    expiresIn: "1m",
  });
  const wrongOwner = jwt.sign({ sid: activeSession.uid }, secret, {
    subject: "other",
    expiresIn: "1m",
  });
  assert.deepEqual(await service.authenticate(valid), {
    uid: admin.uid,
    type: admin.type,
  });
  await assert.rejects(service.authenticate(wrongOwner), { status: 401 });
});

test("only a super admin can create an admin or view login attempts", async () => {
  const service = new AuthService({}, config);
  await assert.rejects(
    service.signup(
      { name: "Test", email: "test@example.com", password: "example-password" },
      { type: "ADMIN" },
    ),
    { status: 403 },
  );
  await assert.rejects(service.loginAttempts({ type: "ADMIN" }), {
    status: 403,
  });
});

test("refresh rejects a concurrent reuse when the session was already rotated", async () => {
  const prisma = {
    admin_session: { findFirst: async () => activeSession },
    $transaction: async (callback) =>
      callback({ admin_session: { updateMany: async () => ({ count: 0 }) } }),
  };
  const service = new AuthService(prisma, config);
  await assert.rejects(
    service.refresh(
      { headers: { cookie: "platform_admin_refresh=example" } },
      {},
    ),
    { status: 401 },
  );
});

test("refresh token replay revokes the remaining session family", async () => {
  let revokeWhere;
  const prisma = {
    admin_session: {
      findFirst: async () => ({
        ...activeSession,
        revoked_at: new Date(),
        replaced_by_session_uid: "new-session",
        family_uid: "family",
      }),
      updateMany: async ({ where }) => {
        revokeWhere = where;
      },
    },
  };
  const service = new AuthService(prisma, config);
  await assert.rejects(
    service.refresh(
      { headers: { cookie: "platform_admin_refresh=old-token" } },
      {},
    ),
    { status: 401 },
  );
  assert.deepEqual(revokeWhere, { family_uid: "family", revoked_at: null });
});

test("successful login stores a hashed refresh token and sets httpOnly cookies", async () => {
  const cookies = {};
  let savedSession;
  let savedAttempt;
  const storedAdmin = {
    ...admin,
    name: "Admin",
    email: "admin@example.com",
    password_hash: await bcrypt.hash("example-password", 4),
  };
  const prisma = {
    admin: { findUnique: async () => storedAdmin },
    platform_admin_login_attempt: { count: async () => 0 },
    $transaction: async (callback) =>
      callback({
        admin_session: {
          create: async ({ data }) => {
            savedSession = data;
            return { uid: "new-session" };
          },
        },
        platform_admin_login_attempt: {
          create: async ({ data }) => {
            savedAttempt = data;
            return {};
          },
        },
      }),
  };
  const service = new AuthService(prisma, config);
  const result = await service.login(
    { email: "admin@example.com", password: "example-password" },
    { ip: "127.0.0.1", get: () => undefined },
    {
      cookie: (name, value, options) => {
        cookies[name] = { value, options };
      },
    },
  );
  assert.equal(result.success, true);
  assert.equal(cookies.platform_admin_access.options.httpOnly, true);
  assert.equal(cookies.platform_admin_refresh.options.httpOnly, true);
  assert.notEqual(
    savedSession.refresh_token_hash,
    cookies.platform_admin_refresh.value,
  );
  assert.equal(
    savedSession.refresh_token_hash,
    createHash("sha256")
      .update(cookies.platform_admin_refresh.value)
      .digest("hex"),
  );
  assert.equal(savedSession.platform_admin_uid, admin.uid);
  assert.match(savedSession.uid, /^[A-Za-z0-9_-]{8}$/);
  assert.match(savedAttempt.uid, /^[A-Za-z0-9_-]{8}$/);
});

test("UID generation returns eight URL-safe characters", () => {
  assert.match(createUid(), /^[A-Za-z0-9_-]{8}$/);
});

test("UID collisions are retried, but other uniqueness failures are not", async () => {
  let attempts = 0;
  const value = await withUidRetry(async () => {
    attempts++;
    if (attempts === 1) throw { code: "P2002", meta: { target: ["uid"] } };
    return "ok";
  });
  assert.equal(value, "ok");
  assert.equal(attempts, 2);

  attempts = 0;
  await assert.rejects(
    withUidRetry(async () => {
      attempts++;
      throw { code: "P2002", meta: { target: ["email"] } };
    }),
    { code: "P2002" },
  );
  assert.equal(attempts, 1);
});

test("UID retry is bounded for adapter-reported collisions", async () => {
  let attempts = 0;
  await assert.rejects(
    withUidRetry(async () => {
      attempts++;
      throw {
        code: "P2002",
        meta: {
          driverAdapterError: { cause: { constraint: { fields: ["uid"] } } },
        },
      };
    }),
    { code: "P2002" },
  );
  assert.equal(attempts, 3);
});
