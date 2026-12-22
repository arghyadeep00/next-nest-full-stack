import { Body, Controller, Post, UseFilters, UseGuards } from "@nestjs/common";
import { ApiCreatedResponse, ApiOperation, ApiTags } from "@nestjs/swagger";
import { ApiExceptionFilter } from "../../../../common/api-exception.filter";
import { SubmitClinicOnboardingDto } from "../dto/req/onboarding.dto";
import { OnboardingRateLimitGuard } from "../guards/onboarding-rate-limit.guard";
import { OnboardingService } from "../onboarding.service";

@ApiTags("Clinic onboarding")
@Controller("api/clinic/onboarding")
@UseFilters(ApiExceptionFilter)
@UseGuards(OnboardingRateLimitGuard)
export class ClinicOnboardingController {
  constructor(private readonly onboardingService: OnboardingService) {}

  @Post()
  @ApiOperation({
    summary: "Submit a clinic onboarding application",
    description:
      "Creates pending tenant entities and an owner account for platform review. Login remains disabled until approval.",
  })
  @ApiCreatedResponse({
    description: "Pending tenant entities were created for review.",
  })
  submit(@Body() dto: SubmitClinicOnboardingDto) {
    return this.onboardingService.submitOnboardingApplication(dto);
  }
}
