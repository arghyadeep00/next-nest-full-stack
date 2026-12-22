"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.ClinicModule = void 0;
const common_1 = require("@nestjs/common");
const auth_module_1 = require("../admin/auth/auth.module");
const clinic_service_1 = require("./services/clinic.service");
const clinic_controller_1 = require("./controllers/clinic.controller");
const onboarding_controller_1 = require("./controllers/onboarding.controller");
const onboarding_approval_controller_1 = require("./controllers/onboarding-approval.controller");
const onboarding_rate_limit_guard_1 = require("./guards/onboarding-rate-limit.guard");
let ClinicModule = class ClinicModule {
};
exports.ClinicModule = ClinicModule;
exports.ClinicModule = ClinicModule = __decorate([
    (0, common_1.Module)({
        imports: [auth_module_1.AuthModule],
        controllers: [
            clinic_controller_1.ClinicController,
            onboarding_controller_1.ClinicOnboardingController,
            onboarding_approval_controller_1.OnboardingApprovalController,
        ],
        providers: [clinic_service_1.ClinicService, onboarding_rate_limit_guard_1.OnboardingRateLimitGuard],
    })
], ClinicModule);
