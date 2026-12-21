import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from "@nestjs/common";
import { Request } from "express";
import { AuthService } from "./auth.service";

export type AdminRequest = Request & {
  admin: { uid: string; type: "ADMIN" | "SUPER_ADMIN" };
};

@Injectable()
export class AdminAuthGuard implements CanActivate {
  constructor(private readonly authService: AuthService) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    const request = context.switchToHttp().getRequest<AdminRequest>();
    const token = this.authService.readCookie(request, "platform_admin_access");
    if (!token) throw new UnauthorizedException("Authentication required");
    request.admin = await this.authService.authenticate(token);
    return true;
  }
}
