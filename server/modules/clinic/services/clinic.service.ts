import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from "@nestjs/common";
import bcrypt from "bcryptjs";
import { PrismaService } from "../../prisma/prisma.service";
import { createUid, withUidRetry } from "../../../common/uid";
import { apiSuccess } from "../../../common/helper/api-response";
import { CreateClinicDto } from "../dto/req/create-clinic.dto";
import { UpdateClinicDto } from "../dto/req/update-clinic.dto";
import { SubmitClinicOnboardingDto } from "../dto/req/onboarding.dto";

@Injectable()
export class ClinicService {
  constructor(private readonly prisma: PrismaService) {}

  create(createClinicDto: CreateClinicDto) {
    return "This action adds a new clinic";
  }

  findAll() {
    return `This action returns all clinic`;
  }

  findOne(id: number) {
    return `This action returns a #${id} clinic`;
  }

  update(id: number, updateClinicDto: UpdateClinicDto) {
    return `This action updates a #${id} clinic`;
  }

  remove(id: number) {
    return `This action removes a #${id} clinic`;
  }

  async submitOnboardingApplication(dto: SubmitClinicOnboardingDto) {
    if (Buffer.byteLength(dto.password, "utf8") > 72) {
      throw new BadRequestException("Password must be at most 72 UTF-8 bytes");
    }

    const passwordHash = await bcrypt.hash(dto.password, 12);
    const email = dto.ownerEmail.trim().toLowerCase();

    return withUidRetry(() =>
      this.prisma.$transaction(async (transaction) => {
        const application = await transaction.onboarding_application.create({
          data: {
            uid: createUid(),
            initiated_by_type: "CUSTOMER",
            initiated_by_customer_contact: email,
            central_account_name: dto.centralAccountName.trim(),
            organization_name: dto.organizationName.trim(),
            initial_center_name: dto.initialCenterName.trim(),
            owner_name: dto.ownerName.trim(),
            owner_email: email,
            owner_phone: dto.ownerPhone?.trim() || null,
            status: "SUBMITTED",
            created_by_user_type: "SYSTEM",
          },
          select: { uid: true },
        });

        const centralAccount = await transaction.central_account.create({
          data: {
            uid: createUid(),
            name: dto.centralAccountName.trim(),
            status: "PENDING",
            created_by_user_type: "SYSTEM",
          },
          select: { uid: true },
        });

        const owner = await transaction.organization_user.create({
          data: {
            uid: createUid(),
            central_account_uid: centralAccount.uid,
            name: dto.ownerName.trim(),
            type: "OWNER",
            email,
            password_hash: passwordHash,
            status: "PENDING",
            created_by_user_type: "SYSTEM",
          },
          select: { uid: true },
        });

        await transaction.central_account.update({
          where: { uid: centralAccount.uid },
          data: { owner_user_uid: owner.uid },
        });

        const organization = await transaction.organization.create({
          data: {
            uid: createUid(),
            central_account_uid: centralAccount.uid,
            name: dto.organizationName.trim(),
            status: "PENDING",
            created_by_user_type: "SYSTEM",
          },
          select: { uid: true },
        });

        const center = await transaction.center.create({
          data: {
            uid: createUid(),
            central_account_uid: centralAccount.uid,
            organization_uid: organization.uid,
            name: dto.initialCenterName.trim(),
            address: dto.initialCenterAddress?.trim() || null,
            email,
            phone: dto.initialCenterPhone?.trim() || null,
            timezone: dto.initialCenterTimezone?.trim() || "Asia/Kolkata",
            status: "PENDING",
            created_by_user_type: "SYSTEM",
          },
          select: { uid: true },
        });

        await transaction.organization_user_organization_access.create({
          data: {
            uid: createUid(),
            user_uid: owner.uid,
            organization_uid: organization.uid,
            central_account_uid: centralAccount.uid,
            role: "ORG_ADMIN",
            status: "PENDING",
            created_by_user_type: "SYSTEM",
          },
        });

        await transaction.organization_user_access.create({
          data: {
            uid: createUid(),
            user_uid: owner.uid,
            center_uid: center.uid,
            organization_uid: organization.uid,
            central_account_uid: centralAccount.uid,
            role: "ORG_ADMIN",
            status: "PENDING",
            created_by_user_type: "SYSTEM",
          },
        });

        await transaction.onboarding_event.create({
          data: {
            uid: createUid(),
            onboarding_application_uid: application.uid,
            event_type: "application_submitted",
            description:
              "Onboarding submitted and tenant entities created pending approval.",
            actor_type: "CUSTOMER",
            metadata: {
              centralAccountUid: centralAccount.uid,
              organizationUid: organization.uid,
              centerUid: center.uid,
            },
            created_by_user_type: "SYSTEM",
          },
        });

        await transaction.onboarding_provisioning_attempt.create({
          data: {
            uid: createUid(),
            onboarding_application_uid: application.uid,
            idempotency_key: `clinic-onboarding:${application.uid}`,
            central_account_uid: centralAccount.uid,
            organization_uid: organization.uid,
            center_uid: center.uid,
            owner_user_uid: owner.uid,
            status: "COMPLETED",
            started_at: new Date(),
            completed_at: new Date(),
            created_by_user_type: "SYSTEM",
          },
        });

        return apiSuccess(
          {
            uid: application.uid,
            status: "PENDING",
            centralAccountUid: centralAccount.uid,
            organizationUid: organization.uid,
            centerUid: center.uid,
            ownerUserUid: owner.uid,
          },
          "Onboarding submitted and pending review.",
        );
      }),
    );
  }

  async approveOnboarding(centralAccountUid: string, adminUid: string) {
    return withUidRetry(() =>
      this.prisma.$transaction(async (transaction) => {
        const account = await transaction.central_account.findUnique({
          where: { uid: centralAccountUid },
          include: {
            organizations: { include: { centers: true } },
            users: {
              include: {
                organization_accesses: true,
                center_accesses: true,
              },
            },
            provisioning_attempts: {
              include: { onboarding_application: true },
            },
          },
        });
        if (!account) throw new NotFoundException("Clinic account not found");
        if (
          account.status !== "PENDING" ||
          account.organizations.length === 0 ||
          account.organizations.some(
            (organization) =>
              organization.status !== "PENDING" ||
              organization.centers.length === 0 ||
              organization.centers.some(
                (center) => center.status !== "PENDING",
              ),
          ) ||
          account.users.length === 0 ||
          account.users.some(
            (user) =>
              user.status !== "PENDING" ||
              user.organization_accesses.length === 0 ||
              user.organization_accesses.some(
                (access) => access.status !== "PENDING",
              ) ||
              user.center_accesses.length === 0 ||
              user.center_accesses.some(
                (access) => access.status !== "PENDING",
              ),
          ) ||
          account.provisioning_attempts.length === 0 ||
          account.provisioning_attempts.some(
            (attempt) =>
              attempt.status !== "COMPLETED" ||
              attempt.onboarding_application.status !== "SUBMITTED",
          )
        ) {
          throw new ConflictException(
            "Clinic onboarding is not awaiting approval",
          );
        }

        const admin = await transaction.admin.findUnique({
          where: { uid: adminUid },
          select: { id: true },
        });
        if (!admin) throw new NotFoundException("Approving admin not found");

        const now = new Date();
        await transaction.central_account.update({
          where: { uid: account.uid },
          data: { status: "ACTIVE" },
        });
        await transaction.organization.updateMany({
          where: { central_account_uid: account.uid, status: "PENDING" },
          data: { status: "ACTIVE" },
        });
        await transaction.center.updateMany({
          where: { central_account_uid: account.uid, status: "PENDING" },
          data: { status: "ACTIVE" },
        });
        await transaction.organization_user.updateMany({
          where: { central_account_uid: account.uid, status: "PENDING" },
          data: { status: "ACTIVE" },
        });
        await transaction.organization_user_organization_access.updateMany({
          where: { central_account_uid: account.uid, status: "PENDING" },
          data: { status: "ACTIVE", valid_from: now },
        });
        await transaction.organization_user_access.updateMany({
          where: { central_account_uid: account.uid, status: "PENDING" },
          data: { status: "ACTIVE", valid_from: now },
        });

        for (const attempt of account.provisioning_attempts) {
          await transaction.onboarding_application.update({
            where: { uid: attempt.onboarding_application_uid },
            data: {
              status: "APPROVED",
              reviewed_by_id: admin.id,
              reviewed_at: now,
            },
          });
          await transaction.onboarding_event.create({
            data: {
              uid: createUid(),
              onboarding_application_uid: attempt.onboarding_application_uid,
              event_type: "application_approved",
              description: "Clinic onboarding approved by a platform admin.",
              actor_type: "PLATFORM_ADMIN",
              actor_id: admin.id,
              metadata: { centralAccountUid: account.uid },
              created_by: admin.id,
              created_by_user_type: "PLATFORM_ADMIN",
            },
          });
        }

        return apiSuccess(
          {
            centralAccountUid: account.uid,
            organizationUids: account.organizations.map(
              (organization) => organization.uid,
            ),
            centerUids: account.organizations.flatMap((organization) =>
              organization.centers.map((center) => center.uid),
            ),
            status: "ACTIVE",
          },
          "Clinic onboarding approved.",
        );
      }),
    );
  }
}
