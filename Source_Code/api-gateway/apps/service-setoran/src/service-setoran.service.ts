
import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';

import { PrismaService } from './database/prisma.service';
import { CreateJenisSampahDto } from './dto/create-jenis-sampah.dto';
import { UpdateJenisSampahDto } from './dto/update-jenis-sampah.dto';
import { CreateSetoranDto } from './dto/create-setoran.dto';
import { NasabahClientService } from './nasabah-client/nasabah-client.service';

@Injectable()
export class ServiceSetoranService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly nasabahClient: NasabahClientService,
  ) {}

  // Membuat jenis sampah
  async createJenisSampah(dto: CreateJenisSampahDto) {
    const existing = await this.prisma.jenisSampah.findFirst({
      where: { namaSampah: dto.namaSampah },
    });

    if (existing) {
      throw new ConflictException('Jenis sampah sudah terdaftar');
    }

    const jenisSampah = await this.prisma.jenisSampah.create({
      data: {
        namaSampah: dto.namaSampah,
        poinPerKg: dto.poinPerKg,
        aktif: dto.aktif ?? true,
      },
    });

    return {
      message: 'Jenis sampah berhasil ditambahkan',
      data: jenisSampah,
    };
  }

  // Mengambil seluruh jenis sampah
  async getAllJenisSampah() {
    return this.prisma.jenisSampah.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  // Mengambil jenis sampah berdasarkan ID
  async getJenisSampahById(id: string) {
    const jenisSampah = await this.prisma.jenisSampah.findUnique({
      where: { id },
    });

    if (!jenisSampah) {
      throw new NotFoundException('Jenis sampah tidak ditemukan');
    }

    return jenisSampah;
  }

  // Memperbarui jenis sampah
  async updateJenisSampah(
    id: string,
    dto: UpdateJenisSampahDto,
  ) {
    const jenisSampah = await this.prisma.jenisSampah.findUnique({
      where: { id },
    });

    if (!jenisSampah) {
      throw new NotFoundException('Jenis sampah tidak ditemukan');
    }

    if (dto.namaSampah && dto.namaSampah !== jenisSampah.namaSampah) {
      const existing = await this.prisma.jenisSampah.findFirst({
        where: { namaSampah: dto.namaSampah },
      });

      if (existing) {
        throw new ConflictException('Nama jenis sampah sudah digunakan');
      }
    }

    const updated = await this.prisma.jenisSampah.update({
      where: { id },
      data: {
        namaSampah: dto.namaSampah,
        poinPerKg: dto.poinPerKg,
        aktif: dto.aktif,
      },
    });

    return {
      message: 'Jenis sampah berhasil diperbarui',
      data: updated,
    };
  }

  // Menghapus jenis sampah secara logis (soft delete)
  async deleteJenisSampah(id: string) {
    const jenisSampah = await this.prisma.jenisSampah.findUnique({
      where: { id },
    });

    if (!jenisSampah) {
      throw new NotFoundException('Jenis sampah tidak ditemukan');
    }

    if (!jenisSampah.aktif) {
      throw new ConflictException('Jenis sampah sudah dinonaktifkan');
    }

    const updated = await this.prisma.jenisSampah.update({
      where: { id },
      data: { aktif: false },
    });

    return {
      message: 'Jenis sampah berhasil dinonaktifkan',
      data: updated,
    };
  }

  // Membuat transaksi setoran
  // petugasId berasal dari identitas pengguna pada JWT
  async createSetoran(
    dto: CreateSetoranDto,
    petugasId: string,
  ) {
    await this.nasabahClient.verifyNasabah(dto.nasabahId);

    const jenisSampahIds = [
      ...new Set(dto.detailSetoran.map((detail) => detail.jenisSampahId)),
    ];

    const jenisSampahList = await this.prisma.jenisSampah.findMany({
      where: {
        id: { in: jenisSampahIds },
        aktif: true,
      },
    });

    if (jenisSampahList.length !== jenisSampahIds.length) {
      throw new BadRequestException(
        'Terdapat jenis sampah yang tidak ditemukan atau tidak aktif',
      );
    }

    const jenisSampahMap = new Map(
      jenisSampahList.map((jenis) => [jenis.id, jenis]),
    );

    const detailData = dto.detailSetoran.map((detail) => {
      const jenisSampah = jenisSampahMap.get(detail.jenisSampahId);

      if (!jenisSampah) {
        throw new NotFoundException('Jenis sampah tidak ditemukan');
      }

      const totalPoin = Math.floor(
        detail.beratKg * jenisSampah.poinPerKg + 0.5,
      );

      return {
        jenisSampahId: jenisSampah.id,
        beratKg: detail.beratKg,
        poinPerKgSnapshot: jenisSampah.poinPerKg,
        totalPoin,
      };
    });

    const totalPoinSetoran = detailData.reduce(
      (total, detail) => total + detail.totalPoin,
      0,
    );

    const setoran = await this.prisma.$transaction(async (tx) => {
      return tx.setoran.create({
        data: {
          nasabahId: dto.nasabahId,
          petugasId: petugasId,
          totalPoin: totalPoinSetoran,
          status: 'PENDING',
          detailSetoran: {
            create: detailData,
          },
        },
        include: {
          detailSetoran: {
            include: { jenisSampah: true },
          },
        },
      });
    });

    return {
      message: 'Setoran berhasil dicatat dan menunggu persetujuan',
      data: setoran,
    };
  }

  // Mengambil transaksi setoran dengan filter opsional nasabahId
  async getAllSetoran(nasabahId?: string) {
    return this.prisma.setoran.findMany({
      where: nasabahId ? { nasabahId } : {},
      include: {
        detailSetoran: {
          include: { jenisSampah: true },
        },
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  // Mengambil detail transaksi setoran
  async getSetoranById(id: string) {
    const setoran = await this.prisma.setoran.findUnique({
      where: { id },
      include: {
        detailSetoran: {
          include: { jenisSampah: true },
        },
      },
    });

    if (!setoran) {
      throw new NotFoundException('Transaksi setoran tidak ditemukan');
    }

    return setoran;
  }

  // Menyetujui setoran dan mengirim kredit poin
  async approveSetoran(id: string) {
    const setoran = await this.getSetoranById(id);

    if (setoran.status !== 'PENDING') {
      throw new ConflictException(
        'Setoran sudah diproses sebelumnya',
      );
    }

    await this.nasabahClient.creditPoints(setoran.nasabahId, {
      referenceId: setoran.id,
      jumlahPoin: setoran.totalPoin,
      keterangan: `Kredit poin dari setoran ${setoran.id}`,
    });

    const updated = await this.prisma.setoran.updateMany({
      where: {
        id,
        status: 'PENDING',
      },
      data: { status: 'APPROVED' },
    });

    if (updated.count !== 1) {
      throw new ConflictException(
        'Status setoran berubah atau sudah diproses',
      );
    }

    return {
      message: 'Setoran berhasil disetujui dan poin telah dikreditkan',
      data: await this.getSetoranById(id),
    };
  }

  // Menolak setoran
  async rejectSetoran(id: string) {
    await this.getSetoranById(id);

    const updated = await this.prisma.setoran.updateMany({
      where: {
        id,
        status: 'PENDING',
      },
      data: { status: 'REJECTED' },
    });

    if (updated.count !== 1) {
      throw new ConflictException(
        'Setoran sudah diproses sebelumnya',
      );
    }

    return {
      message: 'Setoran berhasil ditolak',
      data: await this.getSetoranById(id),
    };
  }
}
