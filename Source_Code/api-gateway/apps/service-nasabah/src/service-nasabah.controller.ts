import {
  Controller,
  Get,
  Post,
  Put,
  Patch,
  Delete,
  Body,
  Param,
  Req,
  UseGuards,
} from '@nestjs/common';
import { Request } from 'express';

import { ServiceNasabahService } from './service-nasabah.service';
import { CreateNasabahDto } from './dto/create-nasabah.dto';
import { UpdateNasabahDto } from './dto/update-nasabah.dto';

import { JwtAuthGuard } from './auth/jwt-auth.guard';
import { RolesGuard } from './auth/roles.guard';
import { Roles } from './auth/roles.decorator';

interface AuthenticatedRequest extends Request {
  user: {
    id: string;
    email: string;
    role: 'ADMIN_PETUGAS' | 'NASABAH';
  };
}

@Controller('nasabah')
export class ServiceNasabahController {
  constructor(
    private readonly nasabahService: ServiceNasabahService,
  ) {}

  // Endpoint publik untuk pemeriksaan kesehatan layanan
  @Get('health')
  health() {
    return {
      message: 'Service Nasabah berjalan',
      status: 'OK',
    };
  }

  // Registrasi nasabah
  @Post()
  createNasabah(@Body() dto: CreateNasabahDto) {
    return this.nasabahService.createNasabah(dto);
  }

  // Melihat profil pribadi nasabah yang sedang login
  @Get('me')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('NASABAH')
  getMyProfile(@Req() req: AuthenticatedRequest) {
    return this.nasabahService.getMyProfile(req.user.id);
  }

  // Mengambil seluruh nasabah aktif (khusus Admin/Petugas)
  @Get()
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN_PETUGAS')
  getAllNasabah() {
    return this.nasabahService.getAllNasabah();
  }

  // Mengambil seluruh nasabah yang sudah dihapus
  @Get('terhapus')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN_PETUGAS')
  getDeletedNasabah() {
    return this.nasabahService.getDeletedNasabah();
  }

  // Memulihkan nasabah yang sudah dihapus
  @Patch(':id/restore')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN_PETUGAS')
  restoreNasabah(@Param('id') id: string) {
    return this.nasabahService.restoreNasabah(id);
  }

  // Mengambil satu nasabah berdasarkan ID
  @Get(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN_PETUGAS')
  getNasabahById(@Param('id') id: string) {
    return this.nasabahService.getNasabahById(id);
  }

  // Memperbarui data nasabah
  @Put(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN_PETUGAS')
  updateNasabah(
    @Param('id') id: string,
    @Body() dto: UpdateNasabahDto,
  ) {
    return this.nasabahService.updateNasabah(id, dto);
  }

  // Menghapus nasabah sementara (Soft Delete)
  @Delete(':id')
  @UseGuards(JwtAuthGuard, RolesGuard)
  @Roles('ADMIN_PETUGAS')
  deleteNasabah(@Param('id') id: string) {
    return this.nasabahService.deleteNasabah(id);
  }
}
