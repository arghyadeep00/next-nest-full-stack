import {
  Body,
  Controller,
  Get,
  Param,
  Patch,
  Post,
  Query,
  Req,
  UseFilters,
  UseGuards,
} from "@nestjs/common";
import {
  ApiCookieAuth,
  ApiExtraModels,
  getSchemaPath,
  ApiOperation,
  ApiResponse,
  ApiTags,
} from "@nestjs/swagger";
import { ApiExceptionFilter } from "../../../common/api-exception.filter";
import { apiSuccess } from "../../../common/helper/api-response";
import { AdminAuthGuard, AdminRequest } from "../auth/auth.guard";
import { SameOriginGuard } from "../auth/same-origin.guard";
import { ErrorResponseDto } from "../auth/dto/auth-response.dto";
import {
  CreateLocationDto,
  CreatePharmacyDto,
  CreateServiceAreaDto,
  LocationParamDto,
  ReferenceDto,
  StateRecordDto,
  PharmacyRecordDto,
  DetailedPharmacyDto,
  LocationRecordDto,
  ServiceAreaRecordDto,
  ServiceAreaParamDto,
  StateQueryDto,
  UidParamDto,
  UpdateLocationDto,
  UpdatePharmacyDto,
  UpdateServiceAreaDto,
} from "./dto/pharmacy.dto";
import { PharmacyService } from "./pharmacy.service";
import { SuperAdminGuard } from "./super-admin.guard";

function successResponse(status: number, model: Function, list = false) {
  const record = { $ref: getSchemaPath(model) };
  return ApiResponse({
    status,
    schema: {
      type: "object",
      required: ["success", "data"],
      properties: {
        success: { type: "boolean", example: true },
        data: list ? { type: "array", items: record } : record,
      },
    },
  });
}

@ApiExtraModels(
  ReferenceDto,
  StateRecordDto,
  PharmacyRecordDto,
  DetailedPharmacyDto,
  LocationRecordDto,
  ServiceAreaRecordDto,
)
@ApiTags("Platform admin pharmacy registration")
@ApiCookieAuth("platform_admin_access")
@ApiResponse({
  status: 401,
  type: ErrorResponseDto,
  description: "Authentication required",
})
@ApiResponse({
  status: 403,
  type: ErrorResponseDto,
  description: "Super admin required",
})
@UseFilters(ApiExceptionFilter)
@UseGuards(SameOriginGuard, AdminAuthGuard, SuperAdminGuard)
@Controller("api/admin")
export class PharmacyController {
  constructor(private readonly service: PharmacyService) {}

  @Get("countries")
  @ApiOperation({ summary: "List active countries" })
  @successResponse(200, ReferenceDto, true)
  async countries() {
    return apiSuccess(await this.service.countries());
  }

  @Get("states")
  @ApiOperation({
    summary: "List active states, optionally filtered by country UID",
  })
  @successResponse(200, StateRecordDto, true)
  async states(@Query() query: StateQueryDto) {
    return apiSuccess(await this.service.states(query.country_uid));
  }

  @Post("pharmacies")
  @ApiOperation({ summary: "Register a pharmacy" })
  @successResponse(201, PharmacyRecordDto, false)
  async create(@Body() data: CreatePharmacyDto, @Req() req: AdminRequest) {
    return apiSuccess(await this.service.create(data, req.admin.uid));
  }

  @Get("pharmacies")
  @ApiOperation({ summary: "List pharmacies" })
  @successResponse(200, PharmacyRecordDto, true)
  async list() {
    return apiSuccess(await this.service.list());
  }

  @Get("pharmacies/:uid")
  @ApiOperation({ summary: "Get a pharmacy with locations and service areas" })
  @successResponse(200, DetailedPharmacyDto, false)
  @ApiResponse({ status: 404, type: ErrorResponseDto })
  async detail(@Param() params: UidParamDto) {
    return apiSuccess(await this.service.detail(params.uid));
  }

  @Patch("pharmacies/:uid")
  @ApiOperation({ summary: "Update a pharmacy" })
  @successResponse(200, PharmacyRecordDto, false)
  async update(
    @Param() params: UidParamDto,
    @Body() data: UpdatePharmacyDto,
    @Req() req: AdminRequest,
  ) {
    return apiSuccess(
      await this.service.update(params.uid, data, req.admin.uid),
    );
  }

  @Post("pharmacies/:uid/locations")
  @ApiOperation({ summary: "Add a pharmacy location" })
  @successResponse(201, LocationRecordDto, false)
  async addLocation(
    @Param() params: UidParamDto,
    @Body() data: CreateLocationDto,
    @Req() req: AdminRequest,
  ) {
    return apiSuccess(
      await this.service.addLocation(params.uid, data, req.admin.uid),
    );
  }

  @Patch("pharmacies/:uid/locations/:locationUid")
  @ApiOperation({ summary: "Update a pharmacy location" })
  @successResponse(200, LocationRecordDto, false)
  async updateLocation(
    @Param() params: LocationParamDto,
    @Body() data: UpdateLocationDto,
    @Req() req: AdminRequest,
  ) {
    return apiSuccess(
      await this.service.updateLocation(
        params.uid,
        params.locationUid,
        data,
        req.admin.uid,
      ),
    );
  }

  @Post("pharmacies/:uid/locations/:locationUid/service-areas")
  @ApiOperation({ summary: "Add state coverage to a location" })
  @successResponse(201, ServiceAreaRecordDto, false)
  @ApiResponse({
    status: 409,
    type: ErrorResponseDto,
    description: "Coverage period overlaps an existing record",
  })
  async addServiceArea(
    @Param() params: LocationParamDto,
    @Body() data: CreateServiceAreaDto,
    @Req() req: AdminRequest,
  ) {
    return apiSuccess(
      await this.service.addServiceArea(
        params.uid,
        params.locationUid,
        data,
        req.admin.uid,
      ),
    );
  }

  @Patch("pharmacies/:uid/locations/:locationUid/service-areas/:areaUid")
  @ApiOperation({ summary: "Close or change the status of a service area" })
  @successResponse(200, ServiceAreaRecordDto, false)
  async updateServiceArea(
    @Param() params: ServiceAreaParamDto,
    @Body() data: UpdateServiceAreaDto,
    @Req() req: AdminRequest,
  ) {
    return apiSuccess(
      await this.service.updateServiceArea(
        params.uid,
        params.locationUid,
        params.areaUid,
        data,
        req.admin.uid,
      ),
    );
  }
}
