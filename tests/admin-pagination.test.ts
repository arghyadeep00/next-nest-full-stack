import "reflect-metadata";
import assert from "node:assert/strict";
import { test } from "node:test";
import {
  buildPaginationMeta,
  getPagination,
} from "../server/common/dto/pagination.dto";
import { Status } from "../prisma/generated/prisma/client";
import { OrganizationUserType } from "../prisma/generated/prisma/client";
import { CenterService } from "../server/modules/admin/center/center.service";
import { CentralAccountService } from "../server/modules/admin/centralAccount/centralAccount.service";
import { OrganizationService } from "../server/modules/admin/organization/organization.service";
import { OrganizationUserService } from "../server/modules/admin/organizationUser/organizationUser.service";
import { PrismaService } from "../server/modules/prisma/prisma.service";

test("getPagination computes defaults and skip offset", () => {
  assert.deepEqual(getPagination(), { page: 1, limit: 10, skip: 0 });
  assert.deepEqual(getPagination({ page: 3, limit: 20 }), {
    page: 3,
    limit: 20,
    skip: 40,
  });
});

test("buildPaginationMeta calculates totalPages with minimum of 1", () => {
  assert.deepEqual(buildPaginationMeta(1, 10, 0), {
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });
  assert.deepEqual(buildPaginationMeta(2, 10, 25), {
    page: 2,
    limit: 10,
    total: 25,
    totalPages: 3,
  });
});

test("CenterService.list applies pagination, filters, and summary counts", async () => {
  let capturedFindArgs: Record<string, unknown> | undefined;
  let capturedCountWhere: Record<string, unknown> | undefined;

  const prisma = {
    center: {
      findMany: async (args: Record<string, unknown>) => {
        capturedFindArgs = args;
        return [{ uid: "ctr-1", name: "Alpha Center" }];
      },
      count: async (args?: { where?: Record<string, unknown> }) => {
        if (!args?.where) return 42;
        if ("OR" in args.where) {
          capturedCountWhere = args.where;
          return 12;
        }
        if (args.where.status === Status.ACTIVE) return 30;
        if (args.where.status === Status.PENDING) return 5;
        return 0;
      },
      groupBy: async () => [
        { central_account_uid: "ca-1" },
        { central_account_uid: "ca-2" },
      ],
    },
  };

  const service = new CenterService(prisma as unknown as PrismaService);
  const result = await service.list({
    page: 2,
    limit: 5,
    search: "  alpha  ",
    status: Status.ACTIVE,
  });

  assert.equal(capturedFindArgs?.skip, 5);
  assert.equal(capturedFindArgs?.take, 5);
  assert.deepEqual(capturedFindArgs?.orderBy, [
    { name: "asc" },
    { uid: "asc" },
  ]);
  assert.equal(
    (capturedFindArgs?.where as Record<string, unknown>)?.status,
    Status.ACTIVE,
  );
  assert.equal(capturedCountWhere?.status, Status.ACTIVE);
  assert.equal(Array.isArray(capturedCountWhere?.OR), true);
  assert.deepEqual(result.meta, {
    page: 2,
    limit: 5,
    total: 12,
    totalPages: 3,
  });
  assert.deepEqual(result.summary, {
    centers: 42,
    active: 30,
    pending: 5,
    centralAccounts: 2,
  });
  assert.equal(result.items.length, 1);
});

test("CentralAccountService.list applies pagination, filters, and summary counts", async () => {
  let capturedFindArgs: Record<string, unknown> | undefined;
  let capturedCountWhere: Record<string, unknown> | undefined;

  const prisma = {
    central_account: {
      findMany: async (args: Record<string, unknown>) => {
        capturedFindArgs = args;
        return [{ uid: "ca-1", name: "Acme Health" }];
      },
      count: async (args?: { where?: Record<string, unknown> }) => {
        if (!args?.where) return 18;
        if ("OR" in args.where) {
          capturedCountWhere = args.where;
          return 11;
        }
        if (args.where.status === Status.ACTIVE) return 14;
        return 0;
      },
    },
    organization: {
      count: async () => 25,
    },
    organization_user: {
      count: async () => 80,
    },
  };

  const service = new CentralAccountService(prisma as unknown as PrismaService);
  const result = await service.list({
    page: 2,
    limit: 10,
    search: " acme ",
    status: Status.PENDING,
  });

  assert.equal(capturedFindArgs?.skip, 10);
  assert.equal(capturedFindArgs?.take, 10);
  assert.deepEqual(capturedFindArgs?.orderBy, [
    { name: "asc" },
    { uid: "asc" },
  ]);
  assert.equal(
    (capturedFindArgs?.where as Record<string, unknown>)?.status,
    Status.PENDING,
  );
  assert.equal(capturedCountWhere?.status, Status.PENDING);
  assert.equal(Array.isArray(capturedCountWhere?.OR), true);
  assert.deepEqual(result.meta, {
    page: 2,
    limit: 10,
    total: 11,
    totalPages: 2,
  });
  assert.deepEqual(result.summary, {
    accounts: 18,
    active: 14,
    organizations: 25,
    users: 80,
  });
  assert.equal(result.items.length, 1);
});

test("OrganizationService.list queries only organization table with pagination, filters, and summary counts", async () => {
  let capturedFindArgs: Record<string, unknown> | undefined;
  let capturedCountWhere: Record<string, unknown> | undefined;

  const prisma = {
    organization: {
      findMany: async (args: Record<string, unknown>) => {
        capturedFindArgs = args;
        return [
          {
            uid: "org-1",
            central_account_uid: "ca-1",
            name: "Acme Diagnostics",
          },
        ];
      },
      count: async (args?: { where?: Record<string, unknown> }) => {
        if (!args?.where) return 15;
        if ("OR" in args.where) {
          capturedCountWhere = args.where;
          return 4;
        }
        if (args.where.status === Status.ACTIVE) return 10;
        if (args.where.status === Status.PENDING) return 3;
        return 0;
      },
      groupBy: async () => [
        { central_account_uid: "ca-1" },
        { central_account_uid: "ca-2" },
      ],
    },
  };

  const service = new OrganizationService(prisma as unknown as PrismaService);
  const result = await service.list({
    page: 2,
    limit: 5,
    search: " acme ",
    status: Status.ACTIVE,
    central_account_uid: " ca-1 ",
  });

  assert.equal(capturedFindArgs?.skip, 5);
  assert.equal(capturedFindArgs?.take, 5);
  assert.equal(capturedFindArgs?.include, undefined);
  assert.deepEqual(capturedFindArgs?.orderBy, [
    { name: "asc" },
    { uid: "asc" },
  ]);
  assert.equal(
    (capturedFindArgs?.where as Record<string, unknown>)?.status,
    Status.ACTIVE,
  );
  assert.equal(
    (capturedFindArgs?.where as Record<string, unknown>)?.central_account_uid,
    "ca-1",
  );
  assert.equal(capturedCountWhere?.status, Status.ACTIVE);
  assert.equal(capturedCountWhere?.central_account_uid, "ca-1");
  assert.equal(Array.isArray(capturedCountWhere?.OR), true);
  assert.deepEqual(result.meta, {
    page: 2,
    limit: 5,
    total: 4,
    totalPages: 1,
  });
  assert.deepEqual(result.summary, {
    organizations: 15,
    active: 10,
    pending: 3,
    centralAccounts: 2,
  });
  assert.equal(result.items.length, 1);
});

test("OrganizationUserService.list queries only organization_user table without password_hash", async () => {
  let capturedFindArgs: Record<string, unknown> | undefined;
  let capturedCountWhere: Record<string, unknown> | undefined;

  const prisma = {
    organization_user: {
      findMany: async (args: Record<string, unknown>) => {
        capturedFindArgs = args;
        return [
          {
            uid: "usr-1",
            central_account_uid: "ca-1",
            name: "Jane Doe",
            email: "jane@example.com",
            type: OrganizationUserType.OWNER,
          },
        ];
      },
      count: async (args?: { where?: Record<string, unknown> }) => {
        if (!args?.where) return 22;
        if ("AND" in args.where) {
          capturedCountWhere = args.where;
          return 3;
        }
        if (args.where.status === Status.ACTIVE) return 18;
        if (args.where.status === Status.PENDING) return 2;
        return 0;
      },
      groupBy: async () => [
        { central_account_uid: "ca-1" },
        { central_account_uid: "ca-2" },
        { central_account_uid: "ca-3" },
      ],
    },
  };

  const service = new OrganizationUserService(
    prisma as unknown as PrismaService,
  );
  const result = await service.list(
    {
      page: 2,
      limit: 5,
      search: " jane ",
      status: Status.ACTIVE,
      type: OrganizationUserType.OWNER,
      central_account_uid: " ca-1 ",
    },
    " org-1 ",
  );

  assert.equal(capturedFindArgs?.skip, 5);
  assert.equal(capturedFindArgs?.take, 5);
  assert.equal(capturedFindArgs?.include, undefined);
  assert.equal(
    (capturedFindArgs?.select as Record<string, unknown>)?.password_hash,
    undefined,
  );
  assert.equal(
    (capturedFindArgs?.select as Record<string, unknown>)?.email,
    true,
  );
  assert.deepEqual(capturedFindArgs?.orderBy, [
    { name: "asc" },
    { uid: "asc" },
  ]);
  assert.equal(
    (capturedFindArgs?.where as Record<string, unknown>)?.status,
    Status.ACTIVE,
  );
  assert.equal(
    (capturedFindArgs?.where as Record<string, unknown>)?.type,
    OrganizationUserType.OWNER,
  );
  assert.equal(
    (capturedFindArgs?.where as Record<string, unknown>)?.central_account_uid,
    "ca-1",
  );
  const filters = (
    capturedFindArgs?.where as {
      AND?: Record<string, unknown>[];
    }
  )?.AND;
  assert.equal(filters?.length, 2);
  assert.deepEqual(filters?.[0], {
    OR: [
      { organization_accesses: { some: { organization_uid: "org-1" } } },
      { center_accesses: { some: { organization_uid: "org-1" } } },
    ],
  });
  assert.equal(capturedCountWhere?.status, Status.ACTIVE);
  assert.equal(capturedCountWhere?.type, OrganizationUserType.OWNER);
  assert.equal(capturedCountWhere?.central_account_uid, "ca-1");
  assert.deepEqual(capturedCountWhere?.AND, filters);
  assert.deepEqual(result.meta, {
    page: 2,
    limit: 5,
    total: 3,
    totalPages: 1,
  });
  assert.deepEqual(result.summary, {
    users: 22,
    active: 18,
    pending: 2,
    centralAccounts: 3,
  });
  assert.equal(result.items.length, 1);
});
