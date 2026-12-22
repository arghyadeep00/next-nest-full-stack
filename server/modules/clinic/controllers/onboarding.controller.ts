import {
  Body,
  Controller,
  Post,
  UseFilters,
  UseGuards,
  ValidationPipe,
} from "@nestjs/common";
import { ApiCreatedResponse, ApiOperation, ApiTags } from "@nestjs/swagger";
import { ApiExceptionFilter } from "../../../common/api-exception.filter";
import { ClinicService } from "../services/clinic.service";
import { SubmitClinicOnboardingDto } from "../dto/req/onboarding.dto";
import { OnboardingRateLimitGuard } from "../guards/onboarding-rate-limit.guard";

@ApiTags("Clinic onboarding")
@Controller("api/clinic/onboarding")
@UseFilters(ApiExceptionFilter)
@UseGuards(OnboardingRateLimitGuard)
export class ClinicOnboardingController {
  constructor(private readonly clinicService: ClinicService) {}

  @Post()
  @ApiOperation({
    summary: "Submit a clinic onboarding application",
    description:
      "Creates pending tenant entities and an owner account for platform review. Login remains disabled until approval.",
  })
  @ApiCreatedResponse({
    description: "Pending tenant entities were created for review.",
  })
  submit(
    @Body(new ValidationPipe({ transform: true, whitelist: true }))
    dto: SubmitClinicOnboardingDto,
  ) {
    return this.clinicService.submitOnboardingApplication(dto);
  }
}
