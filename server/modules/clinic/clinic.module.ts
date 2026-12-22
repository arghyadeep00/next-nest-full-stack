import { Module } from "@nestjs/common";
import { AuthModule as AdminAuthModule } from "../admin/auth/auth.module";
import { OnboardingRateLimitGuard } from "./onboarding/guards/onboarding-rate-limit.guard";
import { OnboardingModule } from "./onboarding/onboarding.module";

@Module({
  imports: [AdminAuthModule, OnboardingModule],
  providers: [OnboardingRateLimitGuard],
})
export class ClinicModule {}
