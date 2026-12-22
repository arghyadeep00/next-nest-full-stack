import {
  Controller,
  Param,
  Patch,
  Req,
  UseFilters,
  UseGuards,
  ValidationPipe,
} from "@nestjs/common";
import { ApiCookieAuth, ApiOperation, ApiTags } from "@nestjs/swagger";
import { Request } from "express";
import { ApiExceptionFilter } from "../../../../common/api-exception.filter";
import { AdminAuthGuard, AdminRequest } from "../../../admin/auth/auth.guard";
import { SameOriginGuard } from "../../../admin/auth/same-origin.guard";
import { ApproveOnboardingParamDto } from "../dto/req/approve-onboarding.dto";
import { OnboardingService } from "../onboarding.service";

@ApiTags("Clinic onboarding administration")
@Controller("api/admin/onboarding")
@UseFilters(ApiExceptionFilter)
@UseGuards(SameOriginGuard, AdminAuthGuard)
@ApiCookieAuth("platform_admin_access")
export class OnboardingApprovalController {
  constructor(private readonly onboardingService: OnboardingService) {}

  @Patch(":centralAccountUid/approve")
  @ApiOperation({ summary: "Approve a pending clinic onboarding" })
  approve(
    @Param(new ValidationPipe({ transform: true, whitelist: true }))
    params: ApproveOnboardingParamDto,
    @Req() request: AdminRequest & Request,
  ) {
    return this.onboardingService.approveOnboarding(
      params.centralAccountUid,
      request.admin.uid,
    );
  }
}
