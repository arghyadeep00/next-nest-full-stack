import "reflect-metadata";
import assert from "node:assert/strict";
import { test } from "node:test";
import { PharmacyService } from "../server/modules/admin/pharmacy/pharmacy.service";
import { SuperAdminGuard } from "../server/modules/admin/pharmacy/super-admin.guard";
import { ExecutionContext, ForbiddenException } from "@nestjs/common";
import { PrismaService } from "../server/modules/prisma/prisma.service";

test("only a super admin can manage pharmacy registration", () => {
  const guard = new SuperAdminGuard();
  const context = (type: string) =>
    ({
      switchToHttp: () => ({ getRequest: () => ({ admin: { type } }) }),
    }) as unknown as ExecutionContext;
  assert.equal(guard.canActivate(context("SUPER_ADMIN")), true);
  assert.throws(() => guard.canActivate(context("ADMIN")), ForbiddenException);
});

test("rejects a location whose state does not belong to the country", async () => {
  const db = {
    pharmacy: { findUnique: async () => ({ uid: "pharmacy" }) },
    state: { findFirst: async () => null },
  };
  const service = new PharmacyService(db as unknown as PrismaService);
  await assert.rejects(
    service.addLocation(
      "pharmacy",
      {
        name: "Location",
        address_line_1: "Address",
        city: "Austin",
        country_uid: "US",
        state_uid: "other",
        postal_code: "12345",
      },
      "admin",
    ),
    /State must belong/,
  );
});

test("rejects overlapping coverage periods", async () => {
  let created = false;
  const tx = {
    pharmacy_service_area: {
      findFirst: async () => ({ uid: "existing" }),
      create: async () => {
        created = true;
      },
    },
  };
  const db = {
    pharmacy_location: { findFirst: async () => ({ uid: "location" }) },
    state: { findFirst: async () => ({ uid: "TX" }) },
    $transaction: async (fn: (tx: unknown) => unknown) => fn(tx),
  };
  const service = new PharmacyService(db as unknown as PrismaService);
  await assert.rejects(
    service.addServiceArea(
      "pharmacy",
      "location",
      { state_uid: "TX" },
      "admin",
    ),
    /overlaps/,
  );
  assert.equal(created, false);
});

test("rejects an end date before the coverage start", async () => {
  const db = {
    pharmacy_location: { findFirst: async () => ({ uid: "location" }) },
    state: { findFirst: async () => ({ uid: "TX" }) },
  };
  const service = new PharmacyService(db as unknown as PrismaService);
  await assert.rejects(
    service.addServiceArea(
      "pharmacy",
      "location",
      {
        state_uid: "TX",
        effective_from: "2027-02-01",
        effective_to: "2027-01-01",
      },
      "admin",
    ),
    /must not be before/,
  );
});
