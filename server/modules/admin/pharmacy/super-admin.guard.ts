import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from "@nestjs/common";
import { AdminRequest } from "../auth/auth.guard";

@Injectable()
export class SuperAdminGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    if (
      context.switchToHttp().getRequest<AdminRequest>().admin.type !==
      "SUPER_ADMIN"
    ) {
      throw new ForbiddenException("Super admin required");
    }
    return true;
  }
}
