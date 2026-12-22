"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.PharmacyController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const api_exception_filter_1 = require("../../../common/api-exception.filter");
const api_response_1 = require("../../../common/helper/api-response");
const auth_guard_1 = require("../auth/auth.guard");
const same_origin_guard_1 = require("../auth/same-origin.guard");
const auth_response_dto_1 = require("../auth/dto/auth-response.dto");
const pharmacy_dto_1 = require("./dto/pharmacy.dto");
const pharmacy_service_1 = require("./pharmacy.service");
const super_admin_guard_1 = require("./super-admin.guard");
function successResponse(status, model, list = false) {
    const record = { $ref: (0, swagger_1.getSchemaPath)(model) };
    return (0, swagger_1.ApiResponse)({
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
let PharmacyController = class PharmacyController {
    constructor(service) {
        this.service = service;
    }
    async countries() {
        return (0, api_response_1.apiSuccess)(await this.service.countries());
    }
    async states(query) {
        return (0, api_response_1.apiSuccess)(await this.service.states(query.country_uid));
    }
    async create(data, req) {
        return (0, api_response_1.apiSuccess)(await this.service.create(data, req.admin.uid));
    }
    async list() {
        return (0, api_response_1.apiSuccess)(await this.service.list());
    }
    async detail(params) {
        return (0, api_response_1.apiSuccess)(await this.service.detail(params.uid));
    }
    async update(params, data, req) {
        return (0, api_response_1.apiSuccess)(await this.service.update(params.uid, data, req.admin.uid));
    }
    async addLocation(params, data, req) {
        return (0, api_response_1.apiSuccess)(await this.service.addLocation(params.uid, data, req.admin.uid));
    }
    async updateLocation(params, data, req) {
        return (0, api_response_1.apiSuccess)(await this.service.updateLocation(params.uid, params.locationUid, data, req.admin.uid));
    }
    async addServiceArea(params, data, req) {
        return (0, api_response_1.apiSuccess)(await this.service.addServiceArea(params.uid, params.locationUid, data, req.admin.uid));
    }
    async updateServiceArea(params, data, req) {
        return (0, api_response_1.apiSuccess)(await this.service.updateServiceArea(params.uid, params.locationUid, params.areaUid, data, req.admin.uid));
    }
};
exports.PharmacyController = PharmacyController;
__decorate([
    (0, common_1.Get)("countries"),
    (0, swagger_1.ApiOperation)({ summary: "List active countries" }),
    successResponse(200, pharmacy_dto_1.ReferenceDto, true),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PharmacyController.prototype, "countries", null);
__decorate([
    (0, common_1.Get)("states"),
    (0, swagger_1.ApiOperation)({
        summary: "List active states, optionally filtered by country UID",
    }),
    successResponse(200, pharmacy_dto_1.StateRecordDto, true),
    __param(0, (0, common_1.Query)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [pharmacy_dto_1.StateQueryDto]),
    __metadata("design:returntype", Promise)
], PharmacyController.prototype, "states", null);
__decorate([
    (0, common_1.Post)("pharmacies"),
    (0, swagger_1.ApiOperation)({ summary: "Register a pharmacy" }),
    successResponse(201, pharmacy_dto_1.PharmacyRecordDto, false),
    __param(0, (0, common_1.Body)()),
    __param(1, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [pharmacy_dto_1.CreatePharmacyDto, Object]),
    __metadata("design:returntype", Promise)
], PharmacyController.prototype, "create", null);
__decorate([
    (0, common_1.Get)("pharmacies"),
    (0, swagger_1.ApiOperation)({ summary: "List pharmacies" }),
    successResponse(200, pharmacy_dto_1.PharmacyRecordDto, true),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", []),
    __metadata("design:returntype", Promise)
], PharmacyController.prototype, "list", null);
__decorate([
    (0, common_1.Get)("pharmacies/:uid"),
    (0, swagger_1.ApiOperation)({ summary: "Get a pharmacy with locations and service areas" }),
    successResponse(200, pharmacy_dto_1.DetailedPharmacyDto, false),
    (0, swagger_1.ApiResponse)({ status: 404, type: auth_response_dto_1.ErrorResponseDto }),
    __param(0, (0, common_1.Param)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [pharmacy_dto_1.UidParamDto]),
    __metadata("design:returntype", Promise)
], PharmacyController.prototype, "detail", null);
__decorate([
    (0, common_1.Patch)("pharmacies/:uid"),
    (0, swagger_1.ApiOperation)({ summary: "Update a pharmacy" }),
    successResponse(200, pharmacy_dto_1.PharmacyRecordDto, false),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [pharmacy_dto_1.UidParamDto,
        pharmacy_dto_1.UpdatePharmacyDto, Object]),
    __metadata("design:returntype", Promise)
], PharmacyController.prototype, "update", null);
__decorate([
    (0, common_1.Post)("pharmacies/:uid/locations"),
    (0, swagger_1.ApiOperation)({ summary: "Add a pharmacy location" }),
    successResponse(201, pharmacy_dto_1.LocationRecordDto, false),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [pharmacy_dto_1.UidParamDto,
        pharmacy_dto_1.CreateLocationDto, Object]),
    __metadata("design:returntype", Promise)
], PharmacyController.prototype, "addLocation", null);
__decorate([
    (0, common_1.Patch)("pharmacies/:uid/locations/:locationUid"),
    (0, swagger_1.ApiOperation)({ summary: "Update a pharmacy location" }),
    successResponse(200, pharmacy_dto_1.LocationRecordDto, false),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [pharmacy_dto_1.LocationParamDto,
        pharmacy_dto_1.UpdateLocationDto, Object]),
    __metadata("design:returntype", Promise)
], PharmacyController.prototype, "updateLocation", null);
__decorate([
    (0, common_1.Post)("pharmacies/:uid/locations/:locationUid/service-areas"),
    (0, swagger_1.ApiOperation)({ summary: "Add state coverage to a location" }),
    successResponse(201, pharmacy_dto_1.ServiceAreaRecordDto, false),
    (0, swagger_1.ApiResponse)({
        status: 409,
        type: auth_response_dto_1.ErrorResponseDto,
        description: "Coverage period overlaps an existing record",
    }),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [pharmacy_dto_1.LocationParamDto,
        pharmacy_dto_1.CreateServiceAreaDto, Object]),
    __metadata("design:returntype", Promise)
], PharmacyController.prototype, "addServiceArea", null);
__decorate([
    (0, common_1.Patch)("pharmacies/:uid/locations/:locationUid/service-areas/:areaUid"),
    (0, swagger_1.ApiOperation)({ summary: "Close or change the status of a service area" }),
    successResponse(200, pharmacy_dto_1.ServiceAreaRecordDto, false),
    __param(0, (0, common_1.Param)()),
    __param(1, (0, common_1.Body)()),
    __param(2, (0, common_1.Req)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [pharmacy_dto_1.ServiceAreaParamDto,
        pharmacy_dto_1.UpdateServiceAreaDto, Object]),
    __metadata("design:returntype", Promise)
], PharmacyController.prototype, "updateServiceArea", null);
exports.PharmacyController = PharmacyController = __decorate([
    (0, swagger_1.ApiExtraModels)(pharmacy_dto_1.ReferenceDto, pharmacy_dto_1.StateRecordDto, pharmacy_dto_1.PharmacyRecordDto, pharmacy_dto_1.DetailedPharmacyDto, pharmacy_dto_1.LocationRecordDto, pharmacy_dto_1.ServiceAreaRecordDto),
    (0, swagger_1.ApiTags)("Platform admin pharmacy registration"),
    (0, swagger_1.ApiCookieAuth)("platform_admin_access"),
    (0, swagger_1.ApiResponse)({
        status: 401,
        type: auth_response_dto_1.ErrorResponseDto,
        description: "Authentication required",
    }),
    (0, swagger_1.ApiResponse)({
        status: 403,
        type: auth_response_dto_1.ErrorResponseDto,
        description: "Super admin required",
    }),
    (0, common_1.UseFilters)(api_exception_filter_1.ApiExceptionFilter),
    (0, common_1.UseGuards)(same_origin_guard_1.SameOriginGuard, auth_guard_1.AdminAuthGuard, super_admin_guard_1.SuperAdminGuard),
    (0, common_1.Controller)("api/admin"),
    __metadata("design:paramtypes", [pharmacy_service_1.PharmacyService])
], PharmacyController);
