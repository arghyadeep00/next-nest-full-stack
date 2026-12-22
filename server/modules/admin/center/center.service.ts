import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class CenterService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.center.findMany({
      include: {
        central_account: {
          select: {
            uid: true,
            owner_user_uid: true,
            name: true,
            status: true,
          },
        },
        organization: {
          select: {
            uid: true,
            name: true,
          },
        },
      },
      orderBy: { name: "asc" },
    });
  }
}
