import {
  Body,
  Controller,
  HttpCode,
  Post,
  Req,
  Res,
  UseFilters,
  UseGuards,
} from "@nestjs/common";
import {
  ApiCookieAuth,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from "@nestjs/swagger";
import { Request, Response } from "express";
import { ApiExceptionFilter } from "../../../common/api-exception.filter";
import { SameOriginGuard } from "../../admin/auth/same-origin.guard";
import { ClinicAuthService } from "./clinic-auth.service";
import { ClinicLoginDto } from "./dto/clinic-login.dto";

@ApiTags("Clinic authentication")
@Controller("api/auth")
@UseFilters(ApiExceptionFilter)
@UseGuards(SameOriginGuard)
export class ClinicAuthController {
  constructor(private readonly clinicAuthService: ClinicAuthService) {}

  @Post("clinic/login")
  @HttpCode(200)
  @ApiOperation({ summary: "Sign in to an approved clinic workspace" })
  @ApiResponse({ status: 200, description: "Login cookies were set" })
  @ApiResponse({ status: 403, description: "Clinic account is pending review" })
  login(
    @Body() dto: ClinicLoginDto,
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    return this.clinicAuthService.login(dto, request, response);
  }

  @Post("refresh")
  @HttpCode(200)
  @ApiCookieAuth("clinic_refresh_token")
  @ApiOperation({ summary: "Rotate the clinic refresh session" })
  refresh(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    return this.clinicAuthService.refresh(request, response);
  }

  @Post("logout")
  @HttpCode(200)
  @ApiCookieAuth("clinic_refresh_token")
  @ApiOperation({ summary: "Revoke and clear the clinic session" })
  logout(
    @Req() request: Request,
    @Res({ passthrough: true }) response: Response,
  ) {
    return this.clinicAuthService.logout(request, response);
  }
}
