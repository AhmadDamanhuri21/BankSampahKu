import {
  CanActivate,
  ExecutionContext,
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { timingSafeEqual } from 'crypto';

@Injectable()
export class InternalTokenGuard implements CanActivate {
  canActivate(context: ExecutionContext): boolean {
    const request = context.switchToHttp().getRequest();
    const receivedToken = request.headers['x-internal-token'];
    const expectedToken = process.env.INTERNAL_SERVICE_TOKEN;

    if (
      typeof receivedToken !== 'string' ||
      !expectedToken
    ) {
      throw new UnauthorizedException(
        'Akses internal tidak diizinkan',
      );
    }

    const receivedBuffer = Buffer.from(receivedToken);
    const expectedBuffer = Buffer.from(expectedToken);

    if (
      receivedBuffer.length !== expectedBuffer.length ||
      !timingSafeEqual(receivedBuffer, expectedBuffer)
    ) {
      throw new UnauthorizedException(
        'Token internal tidak valid',
      );
    }

    return true;
  }
}
