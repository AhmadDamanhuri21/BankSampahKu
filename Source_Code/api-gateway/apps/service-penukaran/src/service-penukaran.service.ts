import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from './database/prisma.service';
import { NasabahClientService } from './nasabah-client/nasabah-client.service';
import { CreateHadiahDto } from './dto/create-hadiah.dto';
import { UpdateHadiahDto } from './dto/update-hadiah.dto';
import { CreatePenukaranDto } from './dto/create-penukaran.dto';

@Injectable()
export class ServicePenukaranService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly nasabahClient: NasabahClientService,
  ) {}

  // Membuat hadiah
  async createHadiah(dto: CreateHadiahDto) {
    const hadiah = await this.prisma.hadiah.create({
      data: {
        namaHadiah: dto.namaHadiah,
        deskripsi: dto.deskripsi,
        poinDibutuhkan: dto.poinDibutuhkan,
        stok: dto.stok,
        aktif: dto.aktif ?? true,
      },
    });

    return {
      message: 'Hadiah berhasil ditambahkan',
      data: hadiah,
    };
  }

  // Mengambil seluruh hadiah
  async getAllHadiah() {
    return this.prisma.hadiah.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  // Mengambil detail hadiah
  async getHadiahById(id: string) {
    const hadiah = await this.prisma.hadiah.findUnique({
      where: { id },
    });

    if (!hadiah) {
      throw new NotFoundException('Hadiah tidak ditemukan');
    }

    return hadiah;
  }

  // Memperbarui hadiah
  async updateHadiah(id: string, dto: UpdateHadiahDto) {
    await this.getHadiahById(id);

    const hadiah = await this.prisma.hadiah.update({
      where: { id },
      data: dto,
    });

    return {
      message: 'Hadiah berhasil diperbarui',
      data: hadiah,
    };
  }

  // Menghapus hadiah
  async deleteHadiah(id: string) {
    const hadiah = await this.getHadiahById(id);

    const transaksiAktif = await this.prisma.penukaran.findFirst({
      where: {
        hadiahId: id,
        status: { in: ['PENDING', 'APPROVED'] },
      },
    });

    if (transaksiAktif) {
      throw new ConflictException(
        'Hadiah tidak dapat dihapus karena masih memiliki transaksi aktif',
      );
    }

    await this.prisma.hadiah.delete({
      where: { id },
    });

    return {
      message: 'Hadiah berhasil dihapus',
      data: {
        id: hadiah.id,
        namaHadiah: hadiah.namaHadiah,
      },
    };
  }

  // Membuat transaksi penukaran
  async createPenukaran(dto: CreatePenukaranDto) {
    await this.nasabahClient.verifyNasabah(dto.nasabahId);

    const hadiah = await this.prisma.hadiah.findUnique({
      where: { id: dto.hadiahId },
    });

    if (!hadiah || !hadiah.aktif) {
      throw new NotFoundException(
        'Hadiah tidak ditemukan atau tidak aktif',
      );
    }

    if (hadiah.stok < dto.jumlah) {
      throw new BadRequestException('Stok hadiah tidak mencukupi');
    }

    const totalPoin = hadiah.poinDibutuhkan * dto.jumlah;

    const penukaran = await this.prisma.penukaran.create({
      data: {
        nasabahId: dto.nasabahId,
        hadiahId: dto.hadiahId,
        jumlah: dto.jumlah,
        poinPerItemSnapshot: hadiah.poinDibutuhkan,
        totalPoin,
        status: 'PENDING',
      },
      include: { hadiah: true },
    });

    return {
      message:
        'Permintaan penukaran berhasil dibuat dan menunggu persetujuan',
      data: penukaran,
    };
  }

  // Mengambil transaksi penukaran dengan filter opsional nasabahId
  async getAllPenukaran(nasabahId?: string) {
    return this.prisma.penukaran.findMany({
      where: nasabahId ? { nasabahId } : {},
      include: { hadiah: true },
      orderBy: { tanggalPenukaran: 'desc' },
    });
  }

  // Mengambil detail transaksi penukaran
  async getPenukaranById(id: string) {
    const penukaran = await this.prisma.penukaran.findUnique({
      where: { id },
      include: { hadiah: true },
    });

    if (!penukaran) {
      throw new NotFoundException(
        'Transaksi penukaran tidak ditemukan',
      );
    }

    return penukaran;
  }

  // Menyetujui penukaran dan memotong poin
  async approvePenukaran(id: string) {
    const penukaran = await this.getPenukaranById(id);

    if (penukaran.status !== 'PENDING') {
      throw new ConflictException(
        'Transaksi penukaran sudah diproses sebelumnya',
      );
    }

    // Reservasi stok dan ubah status secara atomik.
    const reserved = await this.prisma.$transaction(async (tx) => {
      const stockUpdate = await tx.hadiah.updateMany({
        where: {
          id: penukaran.hadiahId,
          aktif: true,
          stok: { gte: penukaran.jumlah },
        },
        data: {
          stok: { decrement: penukaran.jumlah },
        },
      });

      if (stockUpdate.count !== 1) {
        throw new BadRequestException(
          'Stok hadiah tidak mencukupi',
        );
      }

      const statusUpdate = await tx.penukaran.updateMany({
        where: {
          id,
          status: 'PENDING',
        },
        data: {
          status: 'APPROVED',
        },
      });

      if (statusUpdate.count !== 1) {
        throw new ConflictException(
          'Transaksi penukaran sudah diproses',
        );
      }

      return true;
    });

    if (reserved) {
      try {
        await this.nasabahClient.debitPoints(
          penukaran.nasabahId,
          penukaran.totalPoin,
          penukaran.id,
          `Penukaran hadiah ${penukaran.hadiah.namaHadiah}`,
        );
      } catch (error: unknown) {
        // Kompensasi stok dan status jika pemotongan poin gagal.
        await this.prisma.$transaction(async (tx) => {
          await tx.penukaran.updateMany({
            where: {
              id,
              status: 'APPROVED',
            },
            data: {
              status: 'PENDING',
            },
          });

          await tx.hadiah.update({
            where: { id: penukaran.hadiahId },
            data: {
              stok: {
                increment: penukaran.jumlah,
              },
            },
          });
        });

        throw error;
      }
    }

    return {
      message:
        'Penukaran berhasil disetujui dan poin telah dipotong',
      data: await this.getPenukaranById(id),
    };
  }

  // Menolak transaksi penukaran
  async rejectPenukaran(id: string) {
    await this.getPenukaranById(id);

    const updated = await this.prisma.penukaran.updateMany({
      where: {
        id,
        status: 'PENDING',
      },
      data: {
        status: 'REJECTED',
      },
    });

    if (updated.count !== 1) {
      throw new ConflictException(
        'Transaksi penukaran sudah diproses',
      );
    }

    return {
      message: 'Penukaran berhasil ditolak',
      data: await this.getPenukaranById(id),
    };
  }

  // Menyelesaikan transaksi yang sudah disetujui
  async completePenukaran(id: string) {
    await this.getPenukaranById(id);

    const updated = await this.prisma.penukaran.updateMany({
      where: {
        id,
        status: 'APPROVED',
      },
      data: {
        status: 'COMPLETED',
      },
    });

    if (updated.count !== 1) {
      throw new ConflictException(
        'Hanya transaksi yang sudah disetujui yang dapat diselesaikan',
      );
    }

    return {
      message: 'Penukaran berhasil diselesaikan',
      data: await this.getPenukaranById(id),
    };
  }
}
