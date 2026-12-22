import {
  Injectable,
  UnauthorizedException,
} from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';

export type UserRole = 'ADMIN_PETUGAS' | 'NASABAH';

export interface JwtPayload {
  sub: string;
  email: string;
  role: UserRole;
}

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor() {
    const secret = process.env.JWT_SECRET;

    if (!secret || secret.trim().length === 0) {
      throw new Error('JWT_SECRET belum dikonfigurasi');
    }

    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: secret,
    });
  }

  async validate(payload: JwtPayload) {
    if (
      !payload.sub ||
      !payload.email ||
      !['ADMIN_PETUGAS', 'NASABAH'].includes(payload.role)
    ) {
      throw new UnauthorizedException('Token tidak valid');
    }

    return {
      id: payload.sub,
      email: payload.email,
      role: payload.role,
    };
  }
}