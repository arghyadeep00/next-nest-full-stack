import { ApiProperty } from "@nestjs/swagger";
import {
  CreatedByUserType,
  Status,
} from "../../../../../prisma/generated/prisma/client";

export class CenterCentralAccountDto {
  @ApiProperty()
  uid!: string;

  @ApiProperty({ type: String, nullable: true })
  owner_user_uid!: string | null;

  @ApiProperty()
  name!: string;

  @ApiProperty({ enum: Status })
  status!: Status;
}

export class CenterOrganizationDto {
  @ApiProperty()
  uid!: string;

  @ApiProperty()
  name!: string;
}

export class CenterRecordDto {
  @ApiProperty()
  id!: number;

  @ApiProperty()
  uid!: string;

  @ApiProperty()
  central_account_uid!: string;

  @ApiProperty({ type: CenterCentralAccountDto })
  central_account!: CenterCentralAccountDto;

  @ApiProperty()
  organization_uid!: string;

  @ApiProperty({ type: CenterOrganizationDto })
  organization!: CenterOrganizationDto;

  @ApiProperty()
  name!: string;

  @ApiProperty({ type: String, nullable: true })
  code!: string | null;

  @ApiProperty()
  timezone!: string;

  @ApiProperty({ type: String, nullable: true })
  address!: string | null;

  @ApiProperty()
  email!: string;

  @ApiProperty({ type: String, nullable: true })
  phone!: string | null;

  @ApiProperty({ enum: Status })
  status!: Status;

  @ApiProperty({ type: String, nullable: true })
  created_by!: string | null;

  @ApiProperty({ enum: CreatedByUserType, nullable: true })
  created_by_user_type!: CreatedByUserType | null;

  @ApiProperty({ type: String, format: "date-time" })
  created_at!: Date;

  @ApiProperty({ type: String, format: "date-time" })
  updated_at!: Date;
}

export class CenterResponseDto {
  @ApiProperty({ example: true })
  success!: boolean;

  @ApiProperty({ type: [CenterRecordDto] })
  data!: CenterRecordDto[];
}
