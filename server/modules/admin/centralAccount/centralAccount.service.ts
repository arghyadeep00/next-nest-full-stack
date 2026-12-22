import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";

@Injectable()
export class CentralAccountService {
  constructor(private readonly prisma: PrismaService) {}

  list() {
    return this.prisma.central_account.findMany({
      include: {
        owner_user: {
          select: { uid: true, name: true, email: true },
        },
        _count: {
          select: {
            organizations: true,
            centers: true,
            users: true,
          },
        },
      },
      orderBy: { name: "asc" },
    });
  }
}
