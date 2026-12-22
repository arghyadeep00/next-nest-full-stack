import { Module } from "@nestjs/common";
import { OnboardingApprovalController } from "./controllers/onboarding-approval.controller";
import { ClinicOnboardingController } from "./controllers/onboarding.controller";
import { OnboardingService } from "./onboarding.service";

@Module({
  imports: [],
  controllers: [OnboardingApprovalController, ClinicOnboardingController],
  providers: [OnboardingService],
  exports: [OnboardingService],
})
export class OnboardingModule {}
