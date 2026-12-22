
import {
  All,
  Body,
  Controller,
  Post,
  Req,
  UseGuards,
  UnauthorizedException,
  NotFoundException,
} from '@nestjs/common';
import type { Request } from 'express';

import { GatewayService } from './gateway.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';

interface AuthenticatedUser {
  sub: string;
  role: string;
}

type AuthenticatedRequest = Request & {
  user?: AuthenticatedUser;
};

@Controller('v2')
export class GatewayV2Controller {
  constructor(private readonly gateway: GatewayService) {}

  private token(req: Request): string | undefined {
    return req.headers.authorization;
  }

  private servicePath(req: Request): string {
    return req.originalUrl.replace(/^\/api\/v2(?=\/|$)/, '');
  }

  @Post('auth/login')
  login(@Body() body: unknown) {
    return this.gateway.nasabah('/auth/login', 'POST', body);
  }

  @UseGuards(JwtAuthGuard)
  @All('{*path}')
  async proxyV2(
    @Req() req: AuthenticatedRequest,
    @Body() body: unknown,
  ) {
    const path = this.servicePath(req);

    const method = req.method as
      | 'GET'
      | 'POST'
      | 'PUT'
      | 'PATCH'
      | 'DELETE';

    const token = this.token(req);

    const nasabahLengkapMatch = path.match(
      /^\/nasabah\/([^/]+)\/lengkap(?:\?.*)?$/,
    );

    if (nasabahLengkapMatch) {
      if (!req.user) {
        throw new UnauthorizedException(
          'Informasi pengguna tidak ditemukan',
        );
      }

      return this.gateway.nasabahLengkap(
        nasabahLengkapMatch[1],
        token,
        req.user,
      );
    }

    if (path === '/nasabah' || path.startsWith('/nasabah/')) {
      return this.gateway.nasabah(path, method, body, token);
    }

    if (
      path === '/jenis-sampah' ||
      path.startsWith('/jenis-sampah/')
    ) {
      return this.gateway.setoran(
        `/setoran${path}`,
        method,
        body,
        token,
      );
    }

    if (path === '/setoran' || path.startsWith('/setoran/')) {
      return this.gateway.setoran(path, method, body, token);
    }

    if (path === '/hadiah' || path.startsWith('/hadiah/')) {
      return this.gateway.penukaran(path, method, body, token);
    }

    if (
      path === '/penukaran' ||
      path.startsWith('/penukaran/')
    ) {
      return this.gateway.penukaran(path, method, body, token);
    }

    throw new NotFoundException(
      'Endpoint API V2 tidak ditemukan',
    );
  }
}
