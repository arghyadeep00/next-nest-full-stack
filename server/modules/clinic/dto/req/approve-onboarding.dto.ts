import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString, MaxLength } from "class-validator";

export class ApproveOnboardingParamDto {
  @ApiProperty({ example: "AbCdEf12" })
  @IsString()
  @IsNotEmpty()
  @MaxLength(64)
  centralAccountUid!: string;
}
