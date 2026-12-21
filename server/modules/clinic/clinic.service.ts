import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";
import { CreateClinicDto } from "./dto/create-clinic.dto";
import { UpdateClinicDto } from "./dto/update-clinic.dto";
import { SubmitClinicOnboardingDto } from "./onboarding.dto";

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
    return this.prisma.$transaction(async (transaction) => {
      const application = await transaction.onboarding_application.create({
        data: {
          initiated_by_type: "CUSTOMER",
          initiated_by_customer_contact: dto.ownerEmail,
          central_account_name: dto.centralAccountName,
          organization_name: dto.organizationName,
          initial_center_name: dto.initialCenterName,
          owner_name: dto.ownerName,
          owner_email: dto.ownerEmail,
          owner_phone: dto.ownerPhone,
          status: "SUBMITTED",
          created_by_user_type: "SYSTEM",
        },
        select: {
          uid: true,
          status: true,
          created_at: true,
        },
      });

      await transaction.onboarding_event.create({
        data: {
          onboarding_application_uid: application.uid,
          event_type: "application_submitted",
          description: "Clinic onboarding application submitted.",
          actor_type: "CUSTOMER",
          created_by_user_type: "SYSTEM",
        },
      });

      return application;
    });
  }
}
