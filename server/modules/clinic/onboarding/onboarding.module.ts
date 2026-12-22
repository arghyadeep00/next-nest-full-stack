import { Module } from "@nestjs/common";
import { AuthModule as AdminAuthModule } from "../../admin/auth/auth.module";
import { AdminAuthGuard } from "../../admin/auth/auth.guard";
import { SameOriginGuard } from "../../admin/auth/same-origin.guard";
import { PrismaModule } from "../../prisma/prisma.module";
import { OnboardingApprovalController } from "./controllers/onboarding-approval.controller";
import { ClinicOnboardingController } from "./controllers/onboarding.controller";
import { OnboardingRateLimitGuard } from "./guards/onboarding-rate-limit.guard";
import { OnboardingService } from "./onboarding.service";

@Module({
  imports: [AdminAuthModule, PrismaModule],
  controllers: [OnboardingApprovalController, ClinicOnboardingController],
  providers: [
    OnboardingService,
    OnboardingRateLimitGuard,
    AdminAuthGuard,
    SameOriginGuard,
  ],
  exports: [OnboardingService],
})
export class OnboardingModule {}
