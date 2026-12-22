import { Module } from "@nestjs/common";
import { AuthModule } from "../auth/auth.module";
import { PrismaModule } from "../../prisma/prisma.module";
import { PharmacyController } from "./pharmacy.controller";
import { PharmacyService } from "./pharmacy.service";
import { SuperAdminGuard } from "./super-admin.guard";

@Module({
  imports: [AuthModule, PrismaModule],
  controllers: [PharmacyController],
  providers: [PharmacyService, SuperAdminGuard],
})
export class PharmacyModule {}
