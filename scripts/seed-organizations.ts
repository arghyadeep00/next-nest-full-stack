import dotenv from "dotenv";
import bcrypt from "bcryptjs";
import { PrismaPg } from "@prisma/adapter-pg";
import {
  CreatedByUserType,
  OrganizationUserType,
  PrismaClient,
  Status,
} from "../prisma/generated/prisma/client";

dotenv.config({ path: ".env.server", quiet: true });

type SeedCentralAccount = {
  uid: string;
  name: string;
  status: Status;
  created_by: string;
  created_by_user_type: CreatedByUserType;
};

type SeedOrganization = {
  uid: string;
  central_account_uid: string;
  name: string;
  status: Status;
  created_by: string;
  created_by_user_type: CreatedByUserType;
};

type SeedOrganizationUser = {
  uid: string;
  central_account_uid: string;
  name: string;
  email: string;
  type: OrganizationUserType;
  status: Status;
  created_by: string;
  created_by_user_type: CreatedByUserType;
  last_login_at: Date | null;
  deleted_at: Date | null;
};

const centralAccounts: SeedCentralAccount[] = [
  {
    uid: "ca_seed1",
    name: "Sunrise Health Group",
    status: Status.ACTIVE,
    created_by: "system-seed",
    created_by_user_type: CreatedByUserType.SYSTEM,
  },
  {
    uid: "ca_seed2",
    name: "MetroCare Network",
    status: Status.ACTIVE,
    created_by: "system-seed",
    created_by_user_type: CreatedByUserType.PLATFORM_ADMIN,
  },
  {
    uid: "ca_seed3",
    name: "Evergreen Diagnostics Holding",
    status: Status.PENDING,
    created_by: "system-seed",
    created_by_user_type: CreatedByUserType.SUPER_ADMIN,
  },
  {
    uid: "ca_seed4",
    name: "Harborview Wellness Partners",
    status: Status.INACTIVE,
    created_by: "system-seed",
    created_by_user_type: CreatedByUserType.SYSTEM,
  },
];

const organizations: SeedOrganization[] = [
  {
    uid: "org_sd01",
    central_account_uid: "ca_seed1",
    name: "Sunrise Primary Care",
    status: Status.ACTIVE,
    created_by: "system-seed",
    created_by_user_type: CreatedByUserType.SUPER_ADMIN,
  },
  {
    uid: "org_sd02",
    central_account_uid: "ca_seed1",
    name: "Sunrise Heart & Vascular",
    status: Status.ACTIVE,
    created_by: "system-seed",
    created_by_user_type: CreatedByUserType.PLATFORM_ADMIN,
  },
  {
    uid: "org_sd03",
    central_account_uid: "ca_seed1",
    name: "Sunrise Women's Health",
    status: Status.ACTIVE,
    created_by: "usr_sd01",
    created_by_user_type: CreatedByUserType.ORGANIZATION_USER,
  },
  {
    uid: "org_sd04",
    central_account_uid: "ca_seed1",
    name: "Sunrise Telehealth Division",
    status: Status.PENDING,
    created_by: "system-seed",
    created_by_user_type: CreatedByUserType.PLATFORM_ADMIN,
  },
  {
    uid: "org_sd05",
    central_account_uid: "ca_seed2",
    name: "MetroCare Downtown Clinic",
    status: Status.ACTIVE,
    created_by: "system-seed",
    created_by_user_type: CreatedByUserType.SUPER_ADMIN,
  },
  {
    uid: "org_sd06",
    central_account_uid: "ca_seed2",
    name: "MetroCare Urgent Care",
    status: Status.ACTIVE,
    created_by: "usr_sd05",
    created_by_user_type: CreatedByUserType.ORGANIZATION_USER,
  },
  {
    uid: "org_sd07",
    central_account_uid: "ca_seed2",
    name: "MetroCare Pediatrics",
    status: Status.INACTIVE,
    created_by: "system-seed",
    created_by_user_type: CreatedByUserType.PLATFORM_ADMIN,
  },
  {
    uid: "org_sd08",
    central_account_uid: "ca_seed3",
    name: "Evergreen Clinical Labs",
    status: Status.PENDING,
    created_by: "system-seed",
    created_by_user_type: CreatedByUserType.SUPER_ADMIN,
  },
  {
    uid: "org_sd09",
    central_account_uid: "ca_seed3",
    name: "Evergreen Imaging Center",
    status: Status.PENDING,
    created_by: "system-seed",
    created_by_user_type: CreatedByUserType.SYSTEM,
  },
  {
    uid: "org_sd10",
    central_account_uid: "ca_seed3",
    name: "Evergreen Pathology Services",
    status: Status.ACTIVE,
    created_by: "usr_sd09",
    created_by_user_type: CreatedByUserType.ORGANIZATION_USER,
  },
  {
    uid: "org_sd11",
    central_account_uid: "ca_seed4",
    name: "Harborview Family Medicine",
    status: Status.SUSPENDED,
    created_by: "system-seed",
    created_by_user_type: CreatedByUserType.SUPER_ADMIN,
  },
  {
    uid: "org_sd12",
    central_account_uid: "ca_seed4",
    name: "Harborview Rehabilitation",
    status: Status.INACTIVE,
    created_by: "system-seed",
    created_by_user_type: CreatedByUserType.SYSTEM,
  },
];

const daysAgo = (days: number) =>
  new Date(Date.now() - days * 24 * 60 * 60 * 1000);

const organizationUsers: SeedOrganizationUser[] = [
  {
    uid: "usr_sd01",
    central_account_uid: "ca_seed1",
    name: "Aarav Mehta",
    email: "aarav.mehta@sunrisehealth.example",
    type: OrganizationUserType.OWNER,
    status: Status.ACTIVE,
    created_by: "system-seed",
    created_by_user_type: CreatedByUserType.SUPER_ADMIN,
    last_login_at: daysAgo(1),
    deleted_at: null,
  },
  {
    uid: "usr_sd02",
    central_account_uid: "ca_seed1",
    name: "Priya Nair",
    email: "priya.nair@sunrisehealth.example",
    type: OrganizationUserType.ADMIN,
    status: Status.ACTIVE,
    created_by: "usr_sd01",
    created_by_user_type: CreatedByUserType.ORGANIZATION_USER,
    last_login_at: daysAgo(2),
    deleted_at: null,
  },
  {
    uid: "usr_sd03",
    central_account_uid: "ca_seed1",
    name: "Rohan Sharma",
    email: "rohan.sharma@sunrisehealth.example",
    type: OrganizationUserType.STAFF,
    status: Status.ACTIVE,
    created_by: "usr_sd02",
    created_by_user_type: CreatedByUserType.ORGANIZATION_USER,
    last_login_at: daysAgo(5),
    deleted_at: null,
  },
  {
    uid: "usr_sd04",
    central_account_uid: "ca_seed1",
    name: "Ananya Iyer",
    email: "ananya.iyer@sunrisehealth.example",
    type: OrganizationUserType.STAFF,
    status: Status.PENDING,
    created_by: "usr_sd01",
    created_by_user_type: CreatedByUserType.ORGANIZATION_USER,
    last_login_at: null,
    deleted_at: null,
  },
  {
    uid: "usr_sd05",
    central_account_uid: "ca_seed2",
    name: "Elena Martinez",
    email: "elena.martinez@metrocare.example",
    type: OrganizationUserType.OWNER,
    status: Status.ACTIVE,
    created_by: "system-seed",
    created_by_user_type: CreatedByUserType.SUPER_ADMIN,
    last_login_at: daysAgo(0),
    deleted_at: null,
  },
  {
    uid: "usr_sd06",
    central_account_uid: "ca_seed2",
    name: "Marcus Johnson",
    email: "marcus.johnson@metrocare.example",
    type: OrganizationUserType.ADMIN,
    status: Status.ACTIVE,
    created_by: "usr_sd05",
    created_by_user_type: CreatedByUserType.ORGANIZATION_USER,
    last_login_at: daysAgo(3),
    deleted_at: null,
  },
  {
    uid: "usr_sd07",
    central_account_uid: "ca_seed2",
    name: "Sophia Chen",
    email: "sophia.chen@metrocare.example",
    type: OrganizationUserType.STAFF,
    status: Status.ACTIVE,
    created_by: "usr_sd06",
    created_by_user_type: CreatedByUserType.ORGANIZATION_USER,
    last_login_at: daysAgo(7),
    deleted_at: null,
  },
  {
    uid: "usr_sd08",
    central_account_uid: "ca_seed2",
    name: "Daniel Kim",
    email: "daniel.kim@metrocare.example",
    type: OrganizationUserType.STAFF,
    status: Status.INACTIVE,
    created_by: "usr_sd05",
    created_by_user_type: CreatedByUserType.ORGANIZATION_USER,
    last_login_at: daysAgo(45),
    deleted_at: daysAgo(12),
  },
  {
    uid: "usr_sd09",
    central_account_uid: "ca_seed3",
    name: "Liam O'Connor",
    email: "liam.oconnor@evergreendiag.example",
    type: OrganizationUserType.OWNER,
    status: Status.PENDING,
    created_by: "system-seed",
    created_by_user_type: CreatedByUserType.PLATFORM_ADMIN,
    last_login_at: null,
    deleted_at: null,
  },
  {
    uid: "usr_sd10",
    central_account_uid: "ca_seed3",
    name: "Maya Patel",
    email: "maya.patel@evergreendiag.example",
    type: OrganizationUserType.ADMIN,
    status: Status.ACTIVE,
    created_by: "usr_sd09",
    created_by_user_type: CreatedByUserType.ORGANIZATION_USER,
    last_login_at: daysAgo(4),
    deleted_at: null,
  },
  {
    uid: "usr_sd11",
    central_account_uid: "ca_seed3",
    name: "Noah Williams",
    email: "noah.williams@evergreendiag.example",
    type: OrganizationUserType.STAFF,
    status: Status.PENDING,
    created_by: "usr_sd10",
    created_by_user_type: CreatedByUserType.ORGANIZATION_USER,
    last_login_at: null,
    deleted_at: null,
  },
  {
    uid: "usr_sd12",
    central_account_uid: "ca_seed4",
    name: "Olivia Brown",
    email: "olivia.brown@harborview.example",
    type: OrganizationUserType.OWNER,
    status: Status.SUSPENDED,
    created_by: "system-seed",
    created_by_user_type: CreatedByUserType.SUPER_ADMIN,
    last_login_at: daysAgo(30),
    deleted_at: null,
  },
  {
    uid: "usr_sd13",
    central_account_uid: "ca_seed4",
    name: "Ethan Davis",
    email: "ethan.davis@harborview.example",
    type: OrganizationUserType.ADMIN,
    status: Status.INACTIVE,
    created_by: "usr_sd12",
    created_by_user_type: CreatedByUserType.ORGANIZATION_USER,
    last_login_at: daysAgo(60),
    deleted_at: null,
  },
  {
    uid: "usr_sd14",
    central_account_uid: "ca_seed4",
    name: "Grace Wilson",
    email: "grace.wilson@harborview.example",
    type: OrganizationUserType.STAFF,
    status: Status.SUSPENDED,
    created_by: "usr_sd12",
    created_by_user_type: CreatedByUserType.ORGANIZATION_USER,
    last_login_at: daysAgo(28),
    deleted_at: null,
  },
];

const accountOwnerMap: Record<string, string> = {
  ca_seed1: "usr_sd01",
  ca_seed2: "usr_sd05",
  ca_seed3: "usr_sd09",
  ca_seed4: "usr_sd12",
};

async function main() {
  const databaseUrl = process.env.DATABASE_URL;
  if (!databaseUrl) throw new Error("DATABASE_URL is required.");

  const seedPassword = process.env.SEED_ORGANIZATION_USER_PASSWORD?.trim();
  const passwordHash = seedPassword
    ? await bcrypt.hash(seedPassword, 12)
    : null;

  const prisma = new PrismaClient({
    adapter: new PrismaPg({ connectionString: databaseUrl }),
  });

  try {
    await prisma.$transaction(
      async (tx) => {
        for (const account of centralAccounts) {
          await tx.central_account.upsert({
            where: { uid: account.uid },
            update: {},
            create: account,
          });
        }

        for (const organization of organizations) {
          await tx.organization.upsert({
            where: { uid: organization.uid },
            update: {},
            create: organization,
          });
        }

        for (const user of organizationUsers) {
          await tx.organization_user.upsert({
            where: {
              central_account_uid_email: {
                central_account_uid: user.central_account_uid,
                email: user.email,
              },
            },
            update: {},
            create: {
              ...user,
              password_hash: passwordHash,
            },
          });
        }

        for (const [accountUid, ownerUid] of Object.entries(accountOwnerMap)) {
          await tx.central_account.updateMany({
            where: { uid: accountUid, owner_user_uid: null },
            data: { owner_user_uid: ownerUid },
          });
        }
      },
      { timeout: 60000 },
    );

    console.log(
      `Organization seed completed: ${centralAccounts.length} central accounts, ${organizations.length} organizations, ${organizationUsers.length} organization users.`,
    );
  } finally {
    await prisma.$disconnect();
  }
}

main().catch((error: unknown) => {
  console.error(
    error instanceof Error ? error.message : "Organization seed failed.",
  );
  process.exitCode = 1;
});
