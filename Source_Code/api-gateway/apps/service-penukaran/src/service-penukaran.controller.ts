
import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  Query,
  ParseUUIDPipe,
  UseGuards,
  Req,
  ForbiddenException,
} from '@nestjs/common';
import type { Request } from 'express';

import { ServicePenukaranService } from './service-penukaran.service';
import { NasabahClientService } from './nasabah-client/nasabah-client.service';

import { CreateHadiahDto } from './dto/create-hadiah.dto';
import { UpdateHadiahDto } from './dto/update-hadiah.dto';
import { CreatePenukaranDto } from './dto/create-penukaran.dto';

import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { RolesGuard } from './auth/roles.guard';
import { Roles } from './auth/roles.decorator';
import type { UserRole } from './auth/jwt.strategy';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    email: string;
    role: UserRole;
  };
}

@Controller()
export class ServicePenukaranController {
  constructor(
    private readonly service: ServicePenukaranService,
    private readonly nasabahClient: NasabahClientService,
  ) {}

  // Health check: publik
  @Get('health')
  health() {
    return {
      message: 'Service Penukaran berjalan',
      status: 'OK',
    };
  }

  // Membuat hadiah: Admin/Petugas
  @Post('hadiah')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN_PETUGAS')
  createHadiah(@Body() dto: CreateHadiahDto) {
    return this.service.createHadiah(dto);
  }

  // Melihat seluruh hadiah: semua pengguna terautentikasi
  @Get('hadiah')
  @UseGuards(JwtAuthGuard)
  getAllHadiah() {
    return this.service.getAllHadiah();
  }

  // Melihat detail hadiah
  @Get('hadiah/:id')
  @UseGuards(JwtAuthGuard)
  getHadiahById(
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    return this.service.getHadiahById(id);
  }

  // Memperbarui hadiah: Admin/Petugas
  @Put('hadiah/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN_PETUGAS')
  updateHadiah(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Body() dto: UpdateHadiahDto,
  ) {
    return this.service.updateHadiah(id, dto);
  }

  // Menghapus hadiah: Admin/Petugas
  @Delete('hadiah/:id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN_PETUGAS')
  deleteHadiah(
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    return this.service.deleteHadiah(id);
  }

  // Membuat penukaran: Admin/Petugas atau Nasabah
  @Post('penukaran')
  @UseGuards(JwtAuthGuard)
  async createPenukaran(
    @Body() dto: CreatePenukaranDto,
    @Req() req: AuthenticatedRequest,
  ) {
    if (req.user.role === 'NASABAH') {
      const ownNasabahId =
        await this.nasabahClient.getNasabahIdByUserId(
          req.user.id,
        );

      if (dto.nasabahId !== ownNasabahId) {
        throw new ForbiddenException(
          'Anda hanya dapat membuat penukaran untuk akun sendiri',
        );
      }
    }

    return this.service.createPenukaran(dto);
  }

  // Admin melihat semua transaksi atau memfilter nasabah.
  // Nasabah hanya melihat transaksi miliknya sendiri.
  @Get('penukaran')
  @UseGuards(JwtAuthGuard)
  async getAllPenukaran(
    @Req() req: AuthenticatedRequest,
    @Query('nasabahId', new ParseUUIDPipe({ optional: true }))
    nasabahId?: string,
  ) {
    if (req.user.role === 'NASABAH') {
      const ownNasabahId =
        await this.nasabahClient.getNasabahIdByUserId(
          req.user.id,
        );

      return this.service.getAllPenukaran(ownNasabahId);
    }

    return this.service.getAllPenukaran(nasabahId);
  }

  // Melihat detail transaksi dengan pemeriksaan kepemilikan
  @Get('penukaran/:id')
  @UseGuards(JwtAuthGuard)
  async getPenukaranById(
    @Param('id', new ParseUUIDPipe()) id: string,
    @Req() req: AuthenticatedRequest,
  ) {
    const penukaran =
      await this.service.getPenukaranById(id);

    if (req.user.role === 'NASABAH') {
      const ownNasabahId =
        await this.nasabahClient.getNasabahIdByUserId(
          req.user.id,
        );

      if (penukaran.nasabahId !== ownNasabahId) {
        throw new ForbiddenException(
          'Anda tidak memiliki akses ke transaksi penukaran ini',
        );
      }
    }

    return penukaran;
  }

  // Menyetujui penukaran: Admin/Petugas
  @Put('penukaran/:id/approve')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN_PETUGAS')
  approvePenukaran(
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    return this.service.approvePenukaran(id);
  }

  // Menolak penukaran: Admin/Petugas
  @Put('penukaran/:id/reject')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN_PETUGAS')
  rejectPenukaran(
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    return this.service.rejectPenukaran(id);
  }

  // Menyelesaikan penukaran: Admin/Petugas
  @Put('penukaran/:id/complete')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN_PETUGAS')
  completePenukaran(
    @Param('id', new ParseUUIDPipe()) id: string,
  ) {
    return this.service.completePenukaran(id);
  }
}
