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
Object.defineProperty(exports, "__esModule", { value: true });
exports.CentralAccountResponseDto = exports.CentralAccountRecordDto = exports.CentralAccountCountsDto = exports.CentralAccountOwnerDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const client_1 = require("../../../../../prisma/generated/prisma/client");
class CentralAccountOwnerDto {
}
exports.CentralAccountOwnerDto = CentralAccountOwnerDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CentralAccountOwnerDto.prototype, "uid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CentralAccountOwnerDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ format: "email" }),
    __metadata("design:type", String)
], CentralAccountOwnerDto.prototype, "email", void 0);
class CentralAccountCountsDto {
}
exports.CentralAccountCountsDto = CentralAccountCountsDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], CentralAccountCountsDto.prototype, "organizations", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], CentralAccountCountsDto.prototype, "centers", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], CentralAccountCountsDto.prototype, "users", void 0);
class CentralAccountRecordDto {
}
exports.CentralAccountRecordDto = CentralAccountRecordDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], CentralAccountRecordDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CentralAccountRecordDto.prototype, "uid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, nullable: true }),
    __metadata("design:type", Object)
], CentralAccountRecordDto.prototype, "owner_user_uid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: CentralAccountOwnerDto, nullable: true }),
    __metadata("design:type", Object)
], CentralAccountRecordDto.prototype, "owner_user", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], CentralAccountRecordDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: client_1.Status }),
    __metadata("design:type", String)
], CentralAccountRecordDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: Number, nullable: true }),
    __metadata("design:type", Object)
], CentralAccountRecordDto.prototype, "created_by", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: client_1.CreatedByUserType, nullable: true }),
    __metadata("design:type", Object)
], CentralAccountRecordDto.prototype, "created_by_user_type", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: "date-time" }),
    __metadata("design:type", Date)
], CentralAccountRecordDto.prototype, "created_at", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, format: "date-time" }),
    __metadata("design:type", Date)
], CentralAccountRecordDto.prototype, "updated_at", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: CentralAccountCountsDto }),
    __metadata("design:type", CentralAccountCountsDto)
], CentralAccountRecordDto.prototype, "_count", void 0);
class CentralAccountResponseDto {
}
exports.CentralAccountResponseDto = CentralAccountResponseDto;
__decorate([
    (0, swagger_1.ApiProperty)({ example: true }),
    __metadata("design:type", Boolean)
], CentralAccountResponseDto.prototype, "success", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [CentralAccountRecordDto] }),
    __metadata("design:type", Array)
], CentralAccountResponseDto.prototype, "data", void 0);
