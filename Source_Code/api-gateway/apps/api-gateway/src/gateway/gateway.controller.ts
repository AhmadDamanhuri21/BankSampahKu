
import {
  All,
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Delete,
  Req,
  UseGuards,
  UnauthorizedException,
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

@Controller('v1')
export class GatewayController {
  constructor(private readonly gateway: GatewayService) {}

  private token(req: Request): string | undefined {
    return req.headers.authorization;
  }

  // Mengambil path beserta query string dari URL asli.
  private servicePath(req: Request): string {
    return req.originalUrl.replace(/^\/api\/v1(?=\/|$)/, '');
  }

  // LOGIN
  @Post('auth/login')
  login(@Body() body: unknown) {
    return this.gateway.nasabah('/auth/login', 'POST', body);
  }

  // NASABAH
  @UseGuards(JwtAuthGuard)
  @Get('nasabah')
  getNasabah(@Req() req: Request) {
    return this.gateway.nasabah(
      this.servicePath(req),
      'GET',
      undefined,
      this.token(req),
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('nasabah/me')
  getNasabahMe(@Req() req: Request) {
    return this.gateway.nasabah(
      this.servicePath(req),
      'GET',
      undefined,
      this.token(req),
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('nasabah/:id/lengkap')
  getNasabahLengkap(
    @Param('id') id: string,
    @Req() req: AuthenticatedRequest,
  ) {
    if (!req.user) {
      throw new UnauthorizedException(
        'Informasi pengguna tidak ditemukan',
      );
    }

    return this.gateway.nasabahLengkap(
      id,
      this.token(req),
      req.user,
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('nasabah/:id')
  getNasabahById(
    @Param('id') id: string,
    @Req() req: Request,
  ) {
    return this.gateway.nasabah(
      `/nasabah/${id}`,
      'GET',
      undefined,
      this.token(req),
    );
  }

  @UseGuards(JwtAuthGuard)
  @Post('nasabah')
  createNasabah(
    @Body() body: unknown,
    @Req() req: Request,
  ) {
    return this.gateway.nasabah(
      '/nasabah',
      'POST',
      body,
      this.token(req),
    );
  }

  @UseGuards(JwtAuthGuard)
  @Put('nasabah/:id')
  updateNasabah(
    @Param('id') id: string,
    @Body() body: unknown,
    @Req() req: Request,
  ) {
    return this.gateway.nasabah(
      `/nasabah/${id}`,
      'PUT',
      body,
      this.token(req),
    );
  }

  // ==========================================
  // JENIS SAMPAH
  // ==========================================

  @UseGuards(JwtAuthGuard)
  @Get('jenis-sampah')
  getJenisSampah(@Req() req: Request) {
    const path = this.servicePath(req);

    return this.gateway.setoran(
      `/setoran${path}`,
      'GET',
      undefined,
      this.token(req),
    );
  }

  @UseGuards(JwtAuthGuard)
  @Get('jenis-sampah/:id')
  getJenisSampahById(
    @Param('id') id: string,
    @Req() req: Request,
  ) {
    const queryIndex = req.originalUrl.indexOf('?');
    const query =
      queryIndex >= 0
        ? req.originalUrl.substring(queryIndex)
        : '';

    return this.gateway.setoran(
      `/setoran/jenis-sampah/${id}${query}`,
      'GET',
      undefined,
      this.token(req),
    );
  }

  // TAMBAH JENIS SAMPAH
  @UseGuards(JwtAuthGuard)
  @Post('jenis-sampah')
  createJenisSampah(
    @Body() body: unknown,
    @Req() req: Request,
  ) {
    return this.gateway.setoran(
      '/setoran/jenis-sampah',
      'POST',
      body,
      this.token(req),
    );
  }

  // UBAH JENIS SAMPAH
  @UseGuards(JwtAuthGuard)
  @Put('jenis-sampah/:id')
  updateJenisSampah(
    @Param('id') id: string,
    @Body() body: unknown,
    @Req() req: Request,
  ) {
    return this.gateway.setoran(
      `/setoran/jenis-sampah/${id}`,
      'PUT',
      body,
      this.token(req),
    );
  }

  // HAPUS / NONAKTIFKAN JENIS SAMPAH
  @UseGuards(JwtAuthGuard)
  @Delete('jenis-sampah/:id')
  deleteJenisSampah(
    @Param('id') id: string,
    @Req() req: Request,
  ) {
    return this.gateway.setoran(
      `/setoran/jenis-sampah/${id}`,
      'DELETE',
      undefined,
      this.token(req),
    );
  }

  // ==========================================
  // PROXY SETORAN
  // ==========================================

  @UseGuards(JwtAuthGuard)
  @All('setoran')
  proxySetoranRoot(
    @Req() req: Request,
    @Body() body: unknown,
  ) {
    return this.gateway.setoran(
      this.servicePath(req),
      req.method as 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
      body,
      this.token(req),
    );
  }

  @UseGuards(JwtAuthGuard)
  @All('setoran/{*path}')
  proxySetoranPath(
    @Req() req: Request,
    @Body() body: unknown,
  ) {
    return this.gateway.setoran(
      this.servicePath(req),
      req.method as 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
      body,
      this.token(req),
    );
  }

  // ==========================================
  // PROXY HADIAH
  // ==========================================

  @UseGuards(JwtAuthGuard)
  @All('hadiah')
  proxyHadiahRoot(
    @Req() req: Request,
    @Body() body: unknown,
  ) {
    return this.gateway.penukaran(
      this.servicePath(req),
      req.method as 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
      body,
      this.token(req),
    );
  }

  @UseGuards(JwtAuthGuard)
  @All('hadiah/{*path}')
  proxyHadiahPath(
    @Req() req: Request,
    @Body() body: unknown,
  ) {
    return this.gateway.penukaran(
      this.servicePath(req),
      req.method as 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
      body,
      this.token(req),
    );
  }

  // ==========================================
  // PROXY PENUKARAN
  // ==========================================

  @UseGuards(JwtAuthGuard)
  @All('penukaran')
  proxyPenukaranRoot(
    @Req() req: Request,
    @Body() body: unknown,
  ) {
    return this.gateway.penukaran(
      this.servicePath(req),
      req.method as 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
      body,
      this.token(req),
    );
  }

  @UseGuards(JwtAuthGuard)
  @All('penukaran/{*path}')
  proxyPenukaranPath(
    @Req() req: Request,
    @Body() body: unknown,
  ) {
    return this.gateway.penukaran(
      this.servicePath(req),
      req.method as 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE',
      body,
      this.token(req),
    );
  }
}
