import { Module } from "@nestjs/common";
import { AuthModule as AdminAuthModule } from "../admin/auth/auth.module";
import { ClinicService } from "./services/clinic.service";
import { ClinicController } from "./controllers/clinic.controller";
import { ClinicOnboardingController } from "./controllers/onboarding.controller";
import { OnboardingApprovalController } from "./controllers/onboarding-approval.controller";
import { OnboardingRateLimitGuard } from "./guards/onboarding-rate-limit.guard";
import { AdminAuthGuard } from "../admin/auth/auth.guard";
import { SameOriginGuard } from "../admin/auth/same-origin.guard";

@Module({
  imports: [AdminAuthModule],
  controllers: [
    ClinicController,
    ClinicOnboardingController,
    OnboardingApprovalController,
  ],
  providers: [
    ClinicService,
    OnboardingRateLimitGuard,
    AdminAuthGuard,
    SameOriginGuard,
  ],
})
export class ClinicModule {}
