import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from '@nestjs/common';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    console.log('[2. Guard] Verifying x-api-key');
    const req = context.switchToHttp().getRequest();
    if (req.headers['x-api-key'] !== 'secret-123') {
      throw new UnauthorizedException('Invalid or missing x-api-key');
    }
    return true;
  }
}
