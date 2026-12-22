import { Injectable } from "@nestjs/common";
import { Prisma, Status } from "../../../../prisma/generated/prisma/client";
import {
  buildPaginationMeta,
  getPagination,
} from "../../../common/dto/pagination.dto";
import { PrismaService } from "../../prisma/prisma.service";
import { OrganizationUserListQueryDto } from "./dto/organizationUser.dto";

@Injectable()
export class OrganizationUserService {
  constructor(private readonly prisma: PrismaService) {}

  async list(query: OrganizationUserListQueryDto = {}) {
    const { page, limit, skip } = getPagination(query);
    const search = query.search?.trim();
    const centralAccountUid = query.central_account_uid?.trim();

    const where: Prisma.organization_userWhereInput = {
      ...(query.status ? { status: query.status } : {}),
      ...(query.type ? { type: query.type } : {}),
      ...(centralAccountUid ? { central_account_uid: centralAccountUid } : {}),
      ...(search
        ? {
            OR: [
              { name: { contains: search, mode: "insensitive" } },
              { email: { contains: search, mode: "insensitive" } },
              { uid: { contains: search, mode: "insensitive" } },
              {
                central_account_uid: { contains: search, mode: "insensitive" },
              },
            ],
          }
        : {}),
    };

    const [items, total, users, active, pending, accountGroups] =
      await Promise.all([
        this.prisma.organization_user.findMany({
          where,
          select: {
            id: true,
            uid: true,
            central_account_uid: true,
            name: true,
            type: true,
            email: true,
            status: true,
            deleted_at: true,
            last_login_at: true,
            created_by: true,
            created_by_user_type: true,
            created_at: true,
            updated_at: true,
          },
          orderBy: [{ name: "asc" }, { uid: "asc" }],
          skip,
          take: limit,
        }),
        this.prisma.organization_user.count({ where }),
        this.prisma.organization_user.count(),
        this.prisma.organization_user.count({
          where: { status: Status.ACTIVE },
        }),
        this.prisma.organization_user.count({
          where: { status: Status.PENDING },
        }),
        this.prisma.organization_user.groupBy({ by: ["central_account_uid"] }),
      ]);

    return {
      items,
      meta: buildPaginationMeta(page, limit, total),
      summary: {
        users,
        active,
        pending,
        centralAccounts: accountGroups.length,
      },
    };
  }
}
