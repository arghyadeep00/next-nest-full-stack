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
exports.ClinicOnboardingController = void 0;
const common_1 = require("@nestjs/common");
const swagger_1 = require("@nestjs/swagger");
const api_exception_filter_1 = require("../../../common/api-exception.filter");
const clinic_service_1 = require("../services/clinic.service");
const onboarding_dto_1 = require("../dto/req/onboarding.dto");
const onboarding_rate_limit_guard_1 = require("../guards/onboarding-rate-limit.guard");
let ClinicOnboardingController = class ClinicOnboardingController {
    constructor(clinicService) {
        this.clinicService = clinicService;
    }
    submit(dto) {
        return this.clinicService.submitOnboardingApplication(dto);
    }
};
exports.ClinicOnboardingController = ClinicOnboardingController;
__decorate([
    (0, common_1.Post)(),
    (0, swagger_1.ApiOperation)({
        summary: "Submit a clinic onboarding application",
        description: "Creates pending tenant entities and an owner account for platform review. Login remains disabled until approval.",
    }),
    (0, swagger_1.ApiCreatedResponse)({
        description: "Pending tenant entities were created for review.",
    }),
    __param(0, (0, common_1.Body)(new common_1.ValidationPipe({ transform: true, whitelist: true }))),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [onboarding_dto_1.SubmitClinicOnboardingDto]),
    __metadata("design:returntype", void 0)
], ClinicOnboardingController.prototype, "submit", null);
exports.ClinicOnboardingController = ClinicOnboardingController = __decorate([
    (0, swagger_1.ApiTags)("Clinic onboarding"),
    (0, common_1.Controller)("api/clinic/onboarding"),
    (0, common_1.UseFilters)(api_exception_filter_1.ApiExceptionFilter),
    (0, common_1.UseGuards)(onboarding_rate_limit_guard_1.OnboardingRateLimitGuard),
    __metadata("design:paramtypes", [clinic_service_1.ClinicService])
], ClinicOnboardingController);
