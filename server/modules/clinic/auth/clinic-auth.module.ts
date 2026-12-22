import { Module } from "@nestjs/common";
import { APP_GUARD } from "@nestjs/core";
import { PrismaModule } from "../../prisma/prisma.module";
import { AuthModule as AdminAuthModule } from "../../admin/auth/auth.module";
import { ClinicAccessGuard } from "./clinic-access.guard";
import { ClinicAuthController } from "./clinic-auth.controller";
import { ClinicAuthService } from "./clinic-auth.service";

@Module({
  imports: [PrismaModule, AdminAuthModule],
  controllers: [ClinicAuthController],
  providers: [
    ClinicAuthService,
    ClinicAccessGuard,
    { provide: APP_GUARD, useExisting: ClinicAccessGuard },
  ],
  exports: [ClinicAuthService, ClinicAccessGuard],
})
export class ClinicAuthModule {}
