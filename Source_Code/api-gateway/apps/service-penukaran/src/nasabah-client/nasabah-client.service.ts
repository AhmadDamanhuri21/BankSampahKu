import {
  BadRequestException,
  ConflictException,
  Injectable,
  InternalServerErrorException,
  NotFoundException,
  ServiceUnavailableException,
  UnauthorizedException,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { AxiosError } from 'axios';

@Injectable()
export class NasabahClientService {
  private readonly baseUrl =
    process.env.NASABAH_SERVICE_URL || 'http://localhost:3000';

  private readonly internalToken =
    process.env.INTERNAL_SERVICE_TOKEN;

  private readonly timeout = 5000;

  constructor(private readonly httpService: HttpService) {}

  private get headers() {
    return {
      'x-internal-token': this.internalToken || '',
    };
  }

  async verifyNasabah(nasabahId: string): Promise<any> {
    try {
      const response = await firstValueFrom(
        this.httpService.get(
          `${this.baseUrl}/internal/nasabah/${nasabahId}/verify`,
          {
            headers: this.headers,
            timeout: this.timeout,
          },
        ),
      );

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async getNasabahIdByUserId(userId: string): Promise<string> {
    try {
      const response = await firstValueFrom(
        this.httpService.get(
          `${this.baseUrl}/internal/nasabah/user/${userId}`,
          {
            headers: this.headers,
            timeout: this.timeout,
          },
        ),
      );

      return response.data.id;
    } catch (error) {
      this.handleError(error);
    }
  }

  async debitPoints(
    nasabahId: string,
    jumlahPoin: number,
    referenceId: string,
    keterangan?: string,
  ): Promise<any> {
    try {
      const response = await firstValueFrom(
        this.httpService.post(
          `${this.baseUrl}/internal/nasabah/${nasabahId}/debit-points`,
          {
            jumlahPoin,
            referenceId,
            keterangan,
          },
          {
            headers: this.headers,
            timeout: this.timeout,
          },
        ),
      );

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  async creditPoints(
    nasabahId: string,
    jumlahPoin: number,
    referenceId: string,
    keterangan?: string,
  ): Promise<any> {
    try {
      const response = await firstValueFrom(
        this.httpService.post(
          `${this.baseUrl}/internal/nasabah/${nasabahId}/credit-points`,
          {
            jumlahPoin,
            referenceId,
            keterangan,
          },
          {
            headers: this.headers,
            timeout: this.timeout,
          },
        ),
      );

      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  private handleError(error: unknown): never {
    const axiosError = error as AxiosError<any>;

    if (axiosError.response) {
      const status = axiosError.response.status;
      const message =
        axiosError.response.data?.message ||
        'Terjadi kesalahan pada Service Nasabah';

      switch (status) {
        case 400:
          throw new BadRequestException(message);

        case 401:
        case 403:
          throw new UnauthorizedException(
            'Akses internal ke Service Nasabah ditolak',
          );

        case 404:
          throw new NotFoundException(message);

        case 409:
          throw new ConflictException(message);

        default:
          throw new ServiceUnavailableException(message);
      }
    }

    if (axiosError.code === 'ECONNABORTED') {
      throw new ServiceUnavailableException(
        'Koneksi ke Service Nasabah timeout',
      );
    }

    throw new ServiceUnavailableException(
      'Service Nasabah tidak dapat dihubungi',
    );
  }
}
