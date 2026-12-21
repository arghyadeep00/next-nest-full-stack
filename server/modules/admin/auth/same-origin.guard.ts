import {
  CanActivate,
  ExecutionContext,
  ForbiddenException,
  Injectable,
} from "@nestjs/common";
import { Request } from "express";

@Injectable()
export class SameOriginGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest<Request>();
    const origin = request.get("origin");
    if (!origin || request.method === "GET") return true;
    try {
      if (new URL(origin).host === request.get("host")) return true;
    } catch {
      // Reject malformed Origin headers.
    }
    throw new ForbiddenException("Cross-origin request rejected");
  }
}
