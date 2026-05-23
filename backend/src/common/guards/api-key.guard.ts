import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';

@Injectable()
export class ApiKeyGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const req = context.switchToHttp().getRequest();
    const provided = (req.headers['x-api-key'] as string | undefined)?.trim();
    const expected = process.env.ADMIN_API_KEY?.trim();

    if (!expected) {
      throw new UnauthorizedException('Server is missing ADMIN_API_KEY');
    }
    if (!provided || provided !== expected) {
      throw new UnauthorizedException('Invalid or missing x-api-key');
    }
    return true;
  }
}
