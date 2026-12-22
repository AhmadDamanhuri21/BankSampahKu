import {
  Injectable,
  NotFoundException,
  ConflictException,
  BadRequestException,
  UnauthorizedException,
  ForbiddenException,
  ServiceUnavailableException,
} from '@nestjs/common';

import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { AxiosError, AxiosRequestConfig } from 'axios';

@Injectable()
export class NasabahClientService {
  constructor(private readonly httpService: HttpService) {}

  private getConfig(): AxiosRequestConfig {
    const baseUrl =
      process.env.NASABAH_SERVICE_URL ?? 'http://localhost:3000';

    const internalToken = process.env.INTERNAL_SERVICE_TOKEN;

    if (!internalToken) {
      throw new ServiceUnavailableException(
        'INTERNAL_SERVICE_TOKEN belum dikonfigurasi',
      );
    }

    return {
      headers: {
        'x-internal-token': internalToken,
      },
      timeout: 5000,
    };
  }

  /**
   * Memastikan nasabah aktif berdasarkan ID nasabah.
   */
  async verifyNasabah(nasabahId: string): Promise<void> {
    const config = this.getConfig();
    const baseUrl =
      process.env.NASABAH_SERVICE_URL ?? 'http://localhost:3000';

    try {
      await firstValueFrom(
        this.httpService.get(
          `${baseUrl}/internal/nasabah/${nasabahId}/verify`,
          config,
        ),
      );
    } catch (error: unknown) {
      this.handleServiceError(error);
    }
  }

  /**
   * Mencari ID nasabah berdasarkan ID user dari JWT.
   * JWT sub adalah users.id, sedangkan transaksi menggunakan nasabah.id.
   */
  async getNasabahIdByUserId(userId: string): Promise<string> {
    const config = this.getConfig();
    const baseUrl =
      process.env.NASABAH_SERVICE_URL ?? 'http://localhost:3000';

    try {
      const response = await firstValueFrom(
        this.httpService.get(
          `${baseUrl}/internal/nasabah/user/${userId}`,
          config,
        ),
      );

      if (!response.data?.id) {
        throw new ServiceUnavailableException(
          'ID nasabah tidak ditemukan dalam respons Service Nasabah',
        );
      }

      return response.data.id as string;
    } catch (error: unknown) {
      this.handleServiceError(error);
    }
  }

  /**
   * Menambahkan poin nasabah setelah setoran disetujui.
   */
  async creditPoints(
    nasabahId: string,
    data: {
      jumlahPoin: number;
      referenceId: string;
      keterangan?: string;
    },
  ) {
    const config = this.getConfig();
    const baseUrl =
      process.env.NASABAH_SERVICE_URL ?? 'http://localhost:3000';

    try {
      const response = await firstValueFrom(
        this.httpService.post(
          `${baseUrl}/internal/nasabah/${nasabahId}/credit-points`,
          data,
          config,
        ),
      );

      return response.data;
    } catch (error: unknown) {
      this.handleServiceError(error);
    }
  }

  /**
   * Mengurangi poin nasabah setelah penukaran disetujui.
   */
  async debitPoints(
    nasabahId: string,
    data: {
      jumlahPoin: number;
      referenceId: string;
      keterangan?: string;
    },
  ) {
    const config = this.getConfig();
    const baseUrl =
      process.env.NASABAH_SERVICE_URL ?? 'http://localhost:3000';

    try {
      const response = await firstValueFrom(
        this.httpService.post(
          `${baseUrl}/internal/nasabah/${nasabahId}/debit-points`,
          data,
          config,
        ),
      );

      return response.data;
    } catch (error: unknown) {
      this.handleServiceError(error);
    }
  }

  /**
   * Menangani kesalahan komunikasi dengan Service Nasabah.
   */
  private handleServiceError(error: unknown): never {
    if (error instanceof AxiosError) {
      const status = error.response?.status;

      switch (status) {
        case 400:
          throw new BadRequestException(
            error.response?.data?.message ??
              'Permintaan ke Service Nasabah tidak valid',
          );

        case 401:
          throw new UnauthorizedException(
            'Autentikasi internal ke Service Nasabah gagal',
          );

        case 403:
          throw new ForbiddenException(
            'Akses ke Service Nasabah ditolak',
          );

        case 404:
          throw new NotFoundException(
            error.response?.data?.message ??
              'Data nasabah tidak ditemukan',
          );

        case 409:
          throw new ConflictException(
            error.response?.data?.message ??
              'Transaksi poin sudah pernah diproses',
          );

        default:
          throw new ServiceUnavailableException(
            'Service Nasabah sedang tidak dapat dihubungi',
          );
      }
    }

    throw new ServiceUnavailableException(
      'Terjadi kesalahan saat menghubungi Service Nasabah',
    );
  }
}
