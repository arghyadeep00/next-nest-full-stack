import { Injectable } from "@nestjs/common";
import { PrismaService } from "../../prisma/prisma.service";
import { apiError } from "../../../common/helper/api-response";

@Injectable()
export class AuthService {
  constructor(private readonly prisma: PrismaService) {}

  async login(data: any) {
    const uid = data.uid;
    const name = data.name;
    const email = data.email;
    const password = data.password;

    if (!uid || !name || !email || !password) {
      return apiError("All fields are required", 400);
    }
    try {
      const checkUser = await this.prisma.admin.findUnique({
        where: { email },
      });
      console.log("login", checkUser);
    } catch (error) {
      console.log(error);
    }

    return;
  }
  async signup(data: any) {
    const uid = data.uid;
    const name = data.name;
    const email = data.name;
    const password_hash = data.password_hash;
    const createUser = await this.prisma.admin.create({
      data: {
        uid,
        name,
        email,
        password_hash,
      },
      select: {
        id: true,
        uid: true,
        name: true,
        email: true,
        type: true,
        status: true,
        created_at: true,
        updated_at: true,
      },
    });
    console.log(createUser)
    return 
  }
  async refresh() {}
  async logout() {}
  async loginAttempts() {}
}
