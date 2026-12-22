"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.OnboardingModule = void 0;
const common_1 = require("@nestjs/common");
const auth_module_1 = require("../../admin/auth/auth.module");
const auth_guard_1 = require("../../admin/auth/auth.guard");
const same_origin_guard_1 = require("../../admin/auth/same-origin.guard");
const prisma_module_1 = require("../../prisma/prisma.module");
const onboarding_approval_controller_1 = require("./controllers/onboarding-approval.controller");
const onboarding_controller_1 = require("./controllers/onboarding.controller");
const onboarding_rate_limit_guard_1 = require("./guards/onboarding-rate-limit.guard");
const onboarding_service_1 = require("./onboarding.service");
let OnboardingModule = class OnboardingModule {
};
exports.OnboardingModule = OnboardingModule;
exports.OnboardingModule = OnboardingModule = __decorate([
    (0, common_1.Module)({
        imports: [auth_module_1.AuthModule, prisma_module_1.PrismaModule],
        controllers: [onboarding_approval_controller_1.OnboardingApprovalController, onboarding_controller_1.ClinicOnboardingController],
        providers: [
            onboarding_service_1.OnboardingService,
            onboarding_rate_limit_guard_1.OnboardingRateLimitGuard,
            auth_guard_1.AdminAuthGuard,
            same_origin_guard_1.SameOriginGuard,
        ],
        exports: [onboarding_service_1.OnboardingService],
    })
], OnboardingModule);
