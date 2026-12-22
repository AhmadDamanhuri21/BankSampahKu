import {
  Injectable,
  ConflictException,
  NotFoundException,
  BadRequestException,
} from '@nestjs/common';
import { Prisma } from './generated/prisma/client';
import * as bcrypt from 'bcrypt';

import { PrismaService } from './database/prisma.service';
import { CreateNasabahDto } from './dto/create-nasabah.dto';
import { UpdateNasabahDto } from './dto/update-nasabah.dto';
import { CreditPointsDto } from './internal/dto/credit-points.dto';
import { DebitPointsDto } from './internal/dto/debit-points.dto';

@Injectable()
export class ServiceNasabahService {
  constructor(private readonly prisma: PrismaService) {}

  async getAllNasabah() {
    return this.prisma.nasabah.findMany({
      where: { deletedAt: null },
      include: {
        user: {
          select: { email: true, role: true },
        },
        wallet: {
          select: { saldoPoin: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async getNasabahById(id: string) {
    const nasabah = await this.prisma.nasabah.findFirst({
      where: { id, deletedAt: null },
      include: {
        user: {
          select: { email: true, role: true },
        },
        wallet: {
          select: { saldoPoin: true },
        },
      },
    });

    if (!nasabah) {
      throw new NotFoundException('Nasabah tidak ditemukan');
    }

    return nasabah;
  }

  async getMyProfile(userId: string) {
    const nasabah = await this.prisma.nasabah.findFirst({
      where: { userId, deletedAt: null },
      include: {
        user: {
          select: { email: true, role: true },
        },
        wallet: {
          select: { saldoPoin: true },
        },
      },
    });

    if (!nasabah) {
      throw new NotFoundException('Profil nasabah tidak ditemukan');
    }

    return {
      message: 'Profil nasabah berhasil diambil',
      data: nasabah,
    };
  }

  // Kredit poin dari transaksi setoran
  async creditPoints(nasabahId: string, dto: CreditPointsDto) {
    try {
      return await this.prisma.$transaction(async (tx) => {
        const nasabah = await tx.nasabah.findFirst({
          where: { id: nasabahId, deletedAt: null },
          include: { wallet: true },
        });

        if (!nasabah) {
          throw new NotFoundException(
            'Nasabah tidak ditemukan atau sudah tidak aktif',
          );
        }

        if (!nasabah.wallet) {
          throw new NotFoundException(
            'Dompet poin nasabah tidak ditemukan',
          );
        }

        await tx.pointTransaction.create({
          data: {
            nasabahId,
            jenisTransaksi: 'MASUK',
            jumlahPoin: dto.jumlahPoin,
            referenceType: 'SETORAN',
            referenceId: dto.referenceId,
            keterangan:
              dto.keterangan ?? 'Kredit poin dari transaksi setoran',
          },
        });

        const wallet = await tx.pointWallet.update({
          where: { nasabahId },
          data: {
            saldoPoin: { increment: dto.jumlahPoin },
          },
        });

        return {
          message: 'Poin nasabah berhasil ditambahkan',
          data: {
            nasabahId,
            referenceId: dto.referenceId,
            jumlahPoin: dto.jumlahPoin,
            saldoPoin: wallet.saldoPoin,
          },
        };
      });
    } catch (error: unknown) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Transaksi setoran ini sudah pernah menghasilkan kredit poin',
        );
      }

      throw error;
    }
  }

  // Debit poin dari transaksi penukaran
  async debitPoints(nasabahId: string, dto: DebitPointsDto) {
    try {
      return await this.prisma.$transaction(async (tx) => {
        const nasabah = await tx.nasabah.findFirst({
          where: { id: nasabahId, deletedAt: null },
          include: { wallet: true },
        });

        if (!nasabah) {
          throw new NotFoundException(
            'Nasabah tidak ditemukan atau sudah tidak aktif',
          );
        }

        if (!nasabah.wallet) {
          throw new NotFoundException(
            'Dompet poin nasabah tidak ditemukan',
          );
        }

        // Catat ledger. Unique reference mencegah debit ganda.
        await tx.pointTransaction.create({
          data: {
            nasabahId,
            jenisTransaksi: 'KELUAR',
            jumlahPoin: dto.jumlahPoin,
            referenceType: 'PENUKARAN',
            referenceId: dto.referenceId,
            keterangan:
              dto.keterangan ?? 'Debit poin dari transaksi penukaran',
          },
        });

        // Saldo hanya dikurangi jika saldo mencukupi.
        const updated = await tx.pointWallet.updateMany({
          where: {
            nasabahId,
            saldoPoin: { gte: dto.jumlahPoin },
          },
          data: {
            saldoPoin: { decrement: dto.jumlahPoin },
          },
        });

        if (updated.count !== 1) {
          throw new BadRequestException('Saldo poin tidak mencukupi');
        }

        const wallet = await tx.pointWallet.findUnique({
          where: { nasabahId },
        });

        return {
          message: 'Poin nasabah berhasil dikurangi',
          data: {
            nasabahId,
            referenceId: dto.referenceId,
            jumlahPoin: dto.jumlahPoin,
            saldoPoin: wallet!.saldoPoin,
          },
        };
      });
    } catch (error: unknown) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Transaksi penukaran ini sudah pernah memotong poin',
        );
      }

      throw error;
    }
  }

  async updateNasabah(id: string, dto: UpdateNasabahDto) {
    const nasabah = await this.prisma.nasabah.findFirst({
      where: { id, deletedAt: null },
      include: { user: true },
    });

    if (!nasabah) {
      throw new NotFoundException('Nasabah tidak ditemukan');
    }

    if (dto.email && dto.email !== nasabah.user.email) {
      const existingUser = await this.prisma.user.findUnique({
        where: { email: dto.email },
      });

      if (existingUser) {
        throw new ConflictException('Email sudah digunakan');
      }
    }

    return this.prisma.$transaction(async (tx) => {
      if (dto.email && dto.email !== nasabah.user.email) {
        await tx.user.update({
          where: { id: nasabah.userId },
          data: { email: dto.email },
        });
      }

      const updatedNasabah = await tx.nasabah.update({
        where: { id },
        data: {
          nama: dto.nama,
          alamat: dto.alamat,
          noHp: dto.noHp,
        },
        include: {
          user: {
            select: { email: true, role: true },
          },
          wallet: {
            select: { saldoPoin: true },
          },
        },
      });

      return {
        message: 'Data nasabah berhasil diperbarui',
        data: updatedNasabah,
      };
    });
  }

  async deleteNasabah(id: string) {
    const nasabah = await this.prisma.nasabah.findFirst({
      where: { id, deletedAt: null },
    });

    if (!nasabah) {
      throw new NotFoundException(
        'Nasabah tidak ditemukan atau sudah dihapus',
      );
    }

    const deletedAt = new Date();

    await this.prisma.nasabah.update({
      where: { id },
      data: { deletedAt },
    });

    return {
      message: 'Nasabah berhasil dihapus sementara',
      data: {
        id: nasabah.id,
        nama: nasabah.nama,
        deletedAt,
      },
    };
  }

  async getDeletedNasabah() {
    return this.prisma.nasabah.findMany({
      where: { deletedAt: { not: null } },
      include: {
        user: {
          select: { email: true, role: true },
        },
        wallet: {
          select: { saldoPoin: true },
        },
      },
      orderBy: { deletedAt: 'desc' },
    });
  }

  async restoreNasabah(id: string) {
    const nasabah = await this.prisma.nasabah.findFirst({
      where: {
        id,
        deletedAt: { not: null },
      },
    });

    if (!nasabah) {
      throw new NotFoundException(
        'Nasabah tidak ditemukan dalam daftar terhapus',
      );
    }

    const restoredNasabah = await this.prisma.nasabah.update({
      where: { id },
      data: { deletedAt: null },
      include: {
        user: {
          select: { email: true, role: true },
        },
        wallet: {
          select: { saldoPoin: true },
        },
      },
    });

    return {
      message: 'Nasabah berhasil dipulihkan',
      data: restoredNasabah,
    };
  }

  async createNasabah(dto: CreateNasabahDto) {
    const existingUser = await this.prisma.user.findUnique({
      where: { email: dto.email },
    });

    if (existingUser) {
      throw new ConflictException('Email sudah terdaftar');
    }

    const passwordHash = await bcrypt.hash(dto.password, 12);

    return this.prisma.$transaction(async (tx) => {
      const user = await tx.user.create({
        data: {
          email: dto.email,
          passwordHash,
          role: 'NASABAH',
        },
      });

      const nasabah = await tx.nasabah.create({
        data: {
          userId: user.id,
          nama: dto.nama,
          alamat: dto.alamat,
          noHp: dto.noHp,
        },
      });

      await tx.pointWallet.create({
        data: {
          nasabahId: nasabah.id,
          saldoPoin: 0,
        },
      });

      return {
        message: 'Nasabah berhasil didaftarkan',
        data: {
          id: nasabah.id,
          nama: nasabah.nama,
          email: user.email,
          role: user.role,
          saldoPoin: 0,
        },
      };
    });
  }
}
