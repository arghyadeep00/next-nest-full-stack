import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";
import { Transform } from "class-transformer";
import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
} from "class-validator";

const trimString = ({ value }: { value: unknown }) =>
  typeof value === "string" ? value.trim() : value;

const optionalTrimmedString = ({ value }: { value: unknown }) => {
  const trimmed = trimString({ value });
  return trimmed === "" ? undefined : trimmed;
};

export class SubmitClinicOnboardingDto {
  @ApiProperty({ example: "Wellness Group", maxLength: 120 })
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  centralAccountName!: string;

  @ApiProperty({ example: "Wellness Texas", maxLength: 120 })
  @Transform(trimString)
  @IsString()
  @IsNotEmpty()
  @MaxLength(120)
  organizationName!: string;

  @ApiPropertyOptional({ example: "Hurst Clinic", maxLength: 120 })
  @Transform(optionalTrimmedString)
  @IsOptional()
  @IsString()
  @MaxLength(120)
  initialCenterName?: string;

  @ApiPropertyOptional({ example: "Alex Morgan", maxLength: 120 })
  @Transform(optionalTrimmedString)
  @IsOptional()
  @IsString()
  @MaxLength(120)
  ownerName?: string;

  @ApiProperty({ example: "owner@example.com", maxLength: 254 })
  @Transform(({ value }: { value: unknown }) =>
    typeof value === "string" ? value.trim().toLowerCase() : value,
  )
  @IsEmail()
  @MaxLength(254)
  ownerEmail!: string;

  @ApiPropertyOptional({ example: "+1 (555) 010-0200", maxLength: 40 })
  @Transform(optionalTrimmedString)
  @IsOptional()
  @IsString()
  @MaxLength(40)
  ownerPhone?: string;
}
