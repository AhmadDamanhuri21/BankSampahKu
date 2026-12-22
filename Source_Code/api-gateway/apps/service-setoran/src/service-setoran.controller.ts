
import {
  Body,
  Controller,
  Get,
  Param,
  Post,
  Put,
  Patch,
  Delete,
  Query,
  Req,
  UseGuards,
  ForbiddenException,
} from '@nestjs/common';
import type { Request } from 'express';

import { ServiceSetoranService } from './service-setoran.service';
import { CreateJenisSampahDto } from './dto/create-jenis-sampah.dto';
import { UpdateJenisSampahDto } from './dto/update-jenis-sampah.dto';
import { CreateSetoranDto } from './dto/create-setoran.dto';

import { NasabahClientService } from './nasabah-client/nasabah-client.service';

import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { RolesGuard } from './auth/roles.guard';
import { Roles } from './auth/roles.decorator';

import { UserRole } from './auth/jwt.strategy';

interface AuthenticatedUser {
  id: string;
  email: string;
  role: UserRole;
}

type AuthenticatedRequest = Request & {
  user: AuthenticatedUser;
};

@Controller('setoran')
@UseGuards(JwtAuthGuard, RolesGuard)
export class ServiceSetoranController {
  constructor(
    private readonly serviceSetoran: ServiceSetoranService,
    private readonly nasabahClient: NasabahClientService,
  ) {}

  // ==========================================
  // JENIS SAMPAH
  // ==========================================

  @Post('jenis-sampah')
  @Roles('ADMIN_PETUGAS')
  createJenisSampah(
    @Body() dto: CreateJenisSampahDto,
  ) {
    return this.serviceSetoran.createJenisSampah(dto);
  }

  @Get('jenis-sampah')
  @Roles('ADMIN_PETUGAS', 'NASABAH')
  getAllJenisSampah() {
    return this.serviceSetoran.getAllJenisSampah();
  }

  @Get('jenis-sampah/:id')
  @Roles('ADMIN_PETUGAS', 'NASABAH')
  getJenisSampahById(
    @Param('id') id: string,
  ) {
    return this.serviceSetoran.getJenisSampahById(id);
  }

  @Put('jenis-sampah/:id')
  @Roles('ADMIN_PETUGAS')
  updateJenisSampah(
    @Param('id') id: string,
    @Body() dto: UpdateJenisSampahDto,
  ) {
    return this.serviceSetoran.updateJenisSampah(id, dto);
  }

  // MENONAKTIFKAN JENIS SAMPAH
  @Delete('jenis-sampah/:id')
  @Roles('ADMIN_PETUGAS')
  deleteJenisSampah(
    @Param('id') id: string,
  ) {
    return this.serviceSetoran.deleteJenisSampah(id);
  }

  // ==========================================
  // TRANSAKSI SETORAN
  // ==========================================

  @Post()
  @Roles('ADMIN_PETUGAS')
  createSetoran(
    @Body() dto: CreateSetoranDto,
    @Req() req: AuthenticatedRequest,
  ) {
    return this.serviceSetoran.createSetoran(
      dto,
      req.user.id,
    );
  }

  @Get()
  @Roles('ADMIN_PETUGAS', 'NASABAH')
  async getAllSetoran(
    @Req() req: AuthenticatedRequest,
    @Query('nasabahId') nasabahId?: string,
  ) {
    if (req.user.role === 'ADMIN_PETUGAS') {
      return this.serviceSetoran.getAllSetoran(nasabahId);
    }

    const idNasabah =
      await this.nasabahClient.getNasabahIdByUserId(
        req.user.id,
      );

    return this.serviceSetoran.getAllSetoran(idNasabah);
  }

  @Get(':id')
  @Roles('ADMIN_PETUGAS', 'NASABAH')
  async getSetoranById(
    @Param('id') id: string,
    @Req() req: AuthenticatedRequest,
  ) {
    const setoran =
      await this.serviceSetoran.getSetoranById(id);

    if (req.user.role === 'NASABAH') {
      const idNasabah =
        await this.nasabahClient.getNasabahIdByUserId(
          req.user.id,
        );

      if (setoran.nasabahId !== idNasabah) {
        throw new ForbiddenException(
          'Anda tidak memiliki akses ke transaksi setoran ini',
        );
      }
    }

    return setoran;
  }

  @Patch(':id/approve')
  @Roles('ADMIN_PETUGAS')
  approveSetoran(
    @Param('id') id: string,
  ) {
    return this.serviceSetoran.approveSetoran(id);
  }

  @Patch(':id/reject')
  @Roles('ADMIN_PETUGAS')
  rejectSetoran(
    @Param('id') id: string,
  ) {
    return this.serviceSetoran.rejectSetoran(id);
  }
}
