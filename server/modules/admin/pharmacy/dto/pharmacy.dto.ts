import { ApiProperty, ApiPropertyOptional, PartialType } from "@nestjs/swagger";
import {
  IsDateString,
  IsEnum,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from "class-validator";
import { Status } from "../../../../../prisma/generated/prisma/client";

export class UidParamDto {
  @ApiProperty() @IsString() @IsNotEmpty() @MaxLength(64) uid!: string;
}

export class LocationParamDto extends UidParamDto {
  @ApiProperty() @IsString() @IsNotEmpty() @MaxLength(64) locationUid!: string;
}

export class ServiceAreaParamDto extends LocationParamDto {
  @ApiProperty() @IsString() @IsNotEmpty() @MaxLength(64) areaUid!: string;
}

export class StateQueryDto {
  @ApiPropertyOptional()
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  country_uid?: string;
}

export class CreatePharmacyDto {
  @ApiProperty({ maxLength: 200 })
  @IsString()
  @IsNotEmpty()
  @MaxLength(200)
  legal_name!: string;
}

export class UpdatePharmacyDto extends PartialType(CreatePharmacyDto) {
  @ApiPropertyOptional({ enum: Status })
  @IsOptional()
  @IsEnum(Status)
  status?: Status;
}

export class CreateLocationDto {
  @ApiProperty() @IsString() @IsNotEmpty() @MaxLength(200) name!: string;
  @ApiProperty()
  @IsString()
  @IsNotEmpty()
  @MaxLength(255)
  address_line_1!: string;
  @ApiProperty() @IsString() @IsNotEmpty() @MaxLength(100) city!: string;
  @ApiProperty() @IsString() @IsNotEmpty() @MaxLength(64) country_uid!: string;
  @ApiProperty() @IsString() @IsNotEmpty() @MaxLength(64) state_uid!: string;
  @ApiProperty() @IsString() @IsNotEmpty() @MaxLength(20) postal_code!: string;
}

export class UpdateLocationDto extends PartialType(CreateLocationDto) {
  @ApiPropertyOptional({ enum: Status })
  @IsOptional()
  @IsEnum(Status)
  status?: Status;
}

export class CreateServiceAreaDto {
  @ApiProperty() @IsString() @IsNotEmpty() @MaxLength(64) state_uid!: string;
  @ApiPropertyOptional({ format: "date-time" })
  @IsOptional()
  @IsDateString()
  effective_from?: string;
  @ApiPropertyOptional({ format: "date-time" })
  @IsOptional()
  @IsDateString()
  effective_to?: string;
}

export class UpdateServiceAreaDto {
  @ApiPropertyOptional({ format: "date-time" })
  @IsOptional()
  @IsDateString()
  effective_to?: string;
  @ApiPropertyOptional({ enum: Status })
  @IsOptional()
  @IsEnum(Status)
  status?: Status;
}

export class ReferenceDto {
  @ApiProperty() id!: number;
  @ApiProperty() uid!: string;
  @ApiProperty() name!: string;
  @ApiProperty() code!: string;
  @ApiProperty({ enum: Status }) status!: Status;
  @ApiProperty() created_at!: Date;
  @ApiProperty() updated_at!: Date;
}

export class StateRecordDto extends ReferenceDto {
  @ApiProperty() country_uid!: string;
}

export class PharmacyRecordDto {
  @ApiProperty() id!: number;
  @ApiProperty() uid!: string;
  @ApiProperty() legal_name!: string;
  @ApiProperty({ enum: Status }) status!: Status;
  @ApiProperty() created_by!: string;
  @ApiProperty({ type: String, nullable: true }) updated_by!: string | null;
  @ApiProperty() created_at!: Date;
  @ApiProperty() updated_at!: Date;
}

export class LocationRecordDto extends CreateLocationDto {
  @ApiProperty() id!: number;
  @ApiProperty() uid!: string;
  @ApiProperty() pharmacy_uid!: string;
  @ApiProperty({ enum: Status }) status!: Status;
  @ApiProperty() created_by!: string;
  @ApiProperty({ type: String, nullable: true }) updated_by!: string | null;
  @ApiProperty() created_at!: Date;
  @ApiProperty() updated_at!: Date;
}

export class ServiceAreaRecordDto {
  @ApiProperty() id!: number;
  @ApiProperty() uid!: string;
  @ApiProperty() pharmacy_location_uid!: string;
  @ApiProperty() state_uid!: string;
  @ApiProperty({ nullable: true, type: String, format: "date-time" })
  effective_from!: Date | null;
  @ApiProperty({ nullable: true, type: String, format: "date-time" })
  effective_to!: Date | null;
  @ApiProperty({ enum: Status }) status!: Status;
  @ApiProperty() created_by!: string;
  @ApiProperty({ type: String, nullable: true }) updated_by!: string | null;
  @ApiProperty() created_at!: Date;
  @ApiProperty() updated_at!: Date;
}

export class DetailedServiceAreaDto extends ServiceAreaRecordDto {
  @ApiProperty({ type: StateRecordDto }) state!: StateRecordDto;
}
export class DetailedLocationDto extends LocationRecordDto {
  @ApiProperty({ type: ReferenceDto }) country!: ReferenceDto;
  @ApiProperty({ type: StateRecordDto }) state!: StateRecordDto;
  @ApiProperty({ type: [DetailedServiceAreaDto] })
  service_areas!: DetailedServiceAreaDto[];
}
export class DetailedPharmacyDto extends PharmacyRecordDto {
  @ApiProperty({ type: [DetailedLocationDto] })
  locations!: DetailedLocationDto[];
}
