import { ApiProperty } from "@nestjs/swagger";
import {
  CreatedByUserType,
  Status,
} from "../../../../../prisma/generated/prisma/client";

export class CentralAccountOwnerDto {
  @ApiProperty()
  uid!: string;

  @ApiProperty()
  name!: string;

  @ApiProperty({ format: "email" })
  email!: string;
}

export class CentralAccountCountsDto {
  @ApiProperty()
  organizations!: number;

  @ApiProperty()
  centers!: number;

  @ApiProperty()
  users!: number;
}

export class CentralAccountRecordDto {
  @ApiProperty()
  id!: number;

  @ApiProperty()
  uid!: string;

  @ApiProperty({ type: String, nullable: true })
  owner_user_uid!: string | null;

  @ApiProperty({ type: CentralAccountOwnerDto, nullable: true })
  owner_user!: CentralAccountOwnerDto | null;

  @ApiProperty()
  name!: string;

  @ApiProperty({ enum: Status })
  status!: Status;

  @ApiProperty({ type: Number, nullable: true })
  created_by!: number | null;

  @ApiProperty({ enum: CreatedByUserType, nullable: true })
  created_by_user_type!: CreatedByUserType | null;

  @ApiProperty({ type: String, format: "date-time" })
  created_at!: Date;

  @ApiProperty({ type: String, format: "date-time" })
  updated_at!: Date;

  @ApiProperty({ type: CentralAccountCountsDto })
  _count!: CentralAccountCountsDto;
}

export class CentralAccountResponseDto {
  @ApiProperty({ example: true })
  success!: boolean;

  @ApiProperty({ type: [CentralAccountRecordDto] })
  data!: CentralAccountRecordDto[];
}
