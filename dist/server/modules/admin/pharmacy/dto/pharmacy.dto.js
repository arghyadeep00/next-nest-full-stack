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
exports.DetailedPharmacyDto = exports.DetailedLocationDto = exports.DetailedServiceAreaDto = exports.ServiceAreaRecordDto = exports.LocationRecordDto = exports.PharmacyRecordDto = exports.StateRecordDto = exports.ReferenceDto = exports.UpdateServiceAreaDto = exports.CreateServiceAreaDto = exports.UpdateLocationDto = exports.CreateLocationDto = exports.UpdatePharmacyDto = exports.CreatePharmacyDto = exports.StateQueryDto = exports.ServiceAreaParamDto = exports.LocationParamDto = exports.UidParamDto = void 0;
const swagger_1 = require("@nestjs/swagger");
const class_validator_1 = require("class-validator");
const client_1 = require("../../../../../prisma/generated/prisma/client");
class UidParamDto {
}
exports.UidParamDto = UidParamDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], UidParamDto.prototype, "uid", void 0);
class LocationParamDto extends UidParamDto {
}
exports.LocationParamDto = LocationParamDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], LocationParamDto.prototype, "locationUid", void 0);
class ServiceAreaParamDto extends LocationParamDto {
}
exports.ServiceAreaParamDto = ServiceAreaParamDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], ServiceAreaParamDto.prototype, "areaUid", void 0);
class StateQueryDto {
}
exports.StateQueryDto = StateQueryDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)(),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], StateQueryDto.prototype, "country_uid", void 0);
class CreatePharmacyDto {
}
exports.CreatePharmacyDto = CreatePharmacyDto;
__decorate([
    (0, swagger_1.ApiProperty)({ maxLength: 200 }),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], CreatePharmacyDto.prototype, "legal_name", void 0);
class UpdatePharmacyDto extends (0, swagger_1.PartialType)(CreatePharmacyDto) {
}
exports.UpdatePharmacyDto = UpdatePharmacyDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: client_1.Status }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(client_1.Status),
    __metadata("design:type", String)
], UpdatePharmacyDto.prototype, "status", void 0);
class CreateLocationDto {
}
exports.CreateLocationDto = CreateLocationDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(200),
    __metadata("design:type", String)
], CreateLocationDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(255),
    __metadata("design:type", String)
], CreateLocationDto.prototype, "address_line_1", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(100),
    __metadata("design:type", String)
], CreateLocationDto.prototype, "city", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], CreateLocationDto.prototype, "country_uid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], CreateLocationDto.prototype, "state_uid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(20),
    __metadata("design:type", String)
], CreateLocationDto.prototype, "postal_code", void 0);
class UpdateLocationDto extends (0, swagger_1.PartialType)(CreateLocationDto) {
}
exports.UpdateLocationDto = UpdateLocationDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: client_1.Status }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(client_1.Status),
    __metadata("design:type", String)
], UpdateLocationDto.prototype, "status", void 0);
class CreateServiceAreaDto {
}
exports.CreateServiceAreaDto = CreateServiceAreaDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    (0, class_validator_1.IsString)(),
    (0, class_validator_1.IsNotEmpty)(),
    (0, class_validator_1.MaxLength)(64),
    __metadata("design:type", String)
], CreateServiceAreaDto.prototype, "state_uid", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ format: "date-time" }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateServiceAreaDto.prototype, "effective_from", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ format: "date-time" }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], CreateServiceAreaDto.prototype, "effective_to", void 0);
class UpdateServiceAreaDto {
}
exports.UpdateServiceAreaDto = UpdateServiceAreaDto;
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ format: "date-time" }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsDateString)(),
    __metadata("design:type", String)
], UpdateServiceAreaDto.prototype, "effective_to", void 0);
__decorate([
    (0, swagger_1.ApiPropertyOptional)({ enum: client_1.Status }),
    (0, class_validator_1.IsOptional)(),
    (0, class_validator_1.IsEnum)(client_1.Status),
    __metadata("design:type", String)
], UpdateServiceAreaDto.prototype, "status", void 0);
class ReferenceDto {
}
exports.ReferenceDto = ReferenceDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ReferenceDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ReferenceDto.prototype, "uid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ReferenceDto.prototype, "name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ReferenceDto.prototype, "code", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: client_1.Status }),
    __metadata("design:type", String)
], ReferenceDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Date)
], ReferenceDto.prototype, "created_at", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Date)
], ReferenceDto.prototype, "updated_at", void 0);
class StateRecordDto extends ReferenceDto {
}
exports.StateRecordDto = StateRecordDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], StateRecordDto.prototype, "country_uid", void 0);
class PharmacyRecordDto {
}
exports.PharmacyRecordDto = PharmacyRecordDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], PharmacyRecordDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], PharmacyRecordDto.prototype, "uid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], PharmacyRecordDto.prototype, "legal_name", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: client_1.Status }),
    __metadata("design:type", String)
], PharmacyRecordDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], PharmacyRecordDto.prototype, "created_by", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, nullable: true }),
    __metadata("design:type", Object)
], PharmacyRecordDto.prototype, "updated_by", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Date)
], PharmacyRecordDto.prototype, "created_at", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Date)
], PharmacyRecordDto.prototype, "updated_at", void 0);
class LocationRecordDto extends CreateLocationDto {
}
exports.LocationRecordDto = LocationRecordDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], LocationRecordDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], LocationRecordDto.prototype, "uid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], LocationRecordDto.prototype, "pharmacy_uid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: client_1.Status }),
    __metadata("design:type", String)
], LocationRecordDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], LocationRecordDto.prototype, "created_by", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, nullable: true }),
    __metadata("design:type", Object)
], LocationRecordDto.prototype, "updated_by", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Date)
], LocationRecordDto.prototype, "created_at", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Date)
], LocationRecordDto.prototype, "updated_at", void 0);
class ServiceAreaRecordDto {
}
exports.ServiceAreaRecordDto = ServiceAreaRecordDto;
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Number)
], ServiceAreaRecordDto.prototype, "id", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ServiceAreaRecordDto.prototype, "uid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ServiceAreaRecordDto.prototype, "pharmacy_location_uid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ServiceAreaRecordDto.prototype, "state_uid", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true, type: String, format: "date-time" }),
    __metadata("design:type", Object)
], ServiceAreaRecordDto.prototype, "effective_from", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ nullable: true, type: String, format: "date-time" }),
    __metadata("design:type", Object)
], ServiceAreaRecordDto.prototype, "effective_to", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ enum: client_1.Status }),
    __metadata("design:type", String)
], ServiceAreaRecordDto.prototype, "status", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", String)
], ServiceAreaRecordDto.prototype, "created_by", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: String, nullable: true }),
    __metadata("design:type", Object)
], ServiceAreaRecordDto.prototype, "updated_by", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Date)
], ServiceAreaRecordDto.prototype, "created_at", void 0);
__decorate([
    (0, swagger_1.ApiProperty)(),
    __metadata("design:type", Date)
], ServiceAreaRecordDto.prototype, "updated_at", void 0);
class DetailedServiceAreaDto extends ServiceAreaRecordDto {
}
exports.DetailedServiceAreaDto = DetailedServiceAreaDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: StateRecordDto }),
    __metadata("design:type", StateRecordDto)
], DetailedServiceAreaDto.prototype, "state", void 0);
class DetailedLocationDto extends LocationRecordDto {
}
exports.DetailedLocationDto = DetailedLocationDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: ReferenceDto }),
    __metadata("design:type", ReferenceDto)
], DetailedLocationDto.prototype, "country", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: StateRecordDto }),
    __metadata("design:type", StateRecordDto)
], DetailedLocationDto.prototype, "state", void 0);
__decorate([
    (0, swagger_1.ApiProperty)({ type: [DetailedServiceAreaDto] }),
    __metadata("design:type", Array)
], DetailedLocationDto.prototype, "service_areas", void 0);
class DetailedPharmacyDto extends PharmacyRecordDto {
}
exports.DetailedPharmacyDto = DetailedPharmacyDto;
__decorate([
    (0, swagger_1.ApiProperty)({ type: [DetailedLocationDto] }),
    __metadata("design:type", Array)
], DetailedPharmacyDto.prototype, "locations", void 0);
