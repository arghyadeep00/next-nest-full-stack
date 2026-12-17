import { Injectable } from "@nestjs/common";
import { PrismaService } from "../prisma/prisma.service";

@Injectable()
export class TasksService {
  constructor(private readonly prisma: PrismaService) {}

  async getTasks() {
    return await this.prisma.task.findMany();
  }

  async getTask(id: number) {
    return await this.prisma.task.findUniqueOrThrow({ where: { id } });
  }

  async createTask(title: string) {
    return await this.prisma.task.create({ data: { title } });
  }
}
