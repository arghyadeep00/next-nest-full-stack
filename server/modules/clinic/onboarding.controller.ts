import {
  Body,
  Controller,
  Post,
  UseInterceptors,
  ValidationPipe,
} from "@nestjs/common";
import { ApiCreatedResponse, ApiOperation, ApiTags } from "@nestjs/swagger";
import { TransformInterceptor } from "../../common/transform.interceptor";
import { ClinicService } from "./clinic.service";
import { SubmitClinicOnboardingDto } from "./onboarding.dto";

@ApiTags("Clinic onboarding")
@Controller("api/clinic/onboarding")
@UseInterceptors(TransformInterceptor)
export class ClinicOnboardingController {
  constructor(private readonly clinicService: ClinicService) {}

  @Post()
  @ApiOperation({
    summary: "Submit a clinic onboarding application",
    description:
      "Creates a customer-submitted application for review. It does not provision an account, organization, or center.",
  })
  @ApiCreatedResponse({ description: "The application was submitted." })
  submit(
    @Body(new ValidationPipe({ transform: true, whitelist: true }))
    dto: SubmitClinicOnboardingDto,
  ) {
    return this.clinicService.submitOnboardingApplication(dto);
  }
}
