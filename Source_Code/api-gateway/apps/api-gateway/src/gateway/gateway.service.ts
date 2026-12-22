import {
  Injectable,
  HttpException,
  ServiceUnavailableException,
  ForbiddenException,
} from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { ConfigService } from '@nestjs/config';
import { firstValueFrom } from 'rxjs';
import type { AxiosRequestConfig } from 'axios';

interface AuthenticatedUser {
  sub: string;
  role: string;
}

@Injectable()
export class GatewayService {
  private readonly nasabahUrl: string;
  private readonly setoranUrl: string;
  private readonly penukaranUrl: string;

  constructor(
    private readonly http: HttpService,
    private readonly config: ConfigService,
  ) {
    this.nasabahUrl =
      this.config.get<string>('NASABAH_SERVICE_URL') ?? 'http://localhost:3000';

    this.setoranUrl =
      this.config.get<string>('SETORAN_SERVICE_URL') ?? 'http://localhost:3002';

    this.penukaranUrl =
      this.config.get<string>('PENUKARAN_SERVICE_URL') ?? 'http://localhost:3003';
  }

  private async request(
    baseUrl: string,
    path: string,
    method: AxiosRequestConfig['method'] = 'GET',
    data?: unknown,
    authorization?: string,
  ) {
    try {
      const response = await firstValueFrom(
        this.http.request({
          baseURL: baseUrl,
          url: path,
          method,
          data,
          headers: authorization
            ? { Authorization: authorization }
            : undefined,
          timeout: 10000,
          maxRedirects: 0,
        }),
      );

      return response.data;
    } catch (error: any) {
      if (error.response) {
        throw new HttpException(
          error.response.data,
          error.response.status,
        );
      }

      throw new ServiceUnavailableException(
        'Microservice tidak dapat dihubungi',
      );
    }
  }

  nasabah(
    path: string,
    method: AxiosRequestConfig['method'] = 'GET',
    data?: unknown,
    token?: string,
  ) {
    return this.request(this.nasabahUrl, path, method, data, token);
  }

  setoran(
    path: string,
    method: AxiosRequestConfig['method'] = 'GET',
    data?: unknown,
    token?: string,
  ) {
    return this.request(this.setoranUrl, path, method, data, token);
  }

  penukaran(
    path: string,
    method: AxiosRequestConfig['method'] = 'GET',
    data?: unknown,
    token?: string,
  ) {
    return this.request(this.penukaranUrl, path, method, data, token);
  }

  async nasabahLengkap(
    id: string,
    token: string | undefined,
    user: AuthenticatedUser,
  ) {
    let nasabah: any;

    if (user.role === 'ADMIN_PETUGAS') {
      // Admin/Petugas dapat melihat profil nasabah berdasarkan ID.
      nasabah = await this.nasabah(
        `/nasabah/${id}`,
        'GET',
        undefined,
        token,
      );
    } else if (user.role === 'NASABAH') {
      // Nasabah hanya boleh mengambil profil miliknya sendiri.
      const response = await this.nasabah(
        '/nasabah/me',
        'GET',
        undefined,
        token,
      );

      nasabah = response?.data ?? response;

      if (nasabah.id !== id) {
        throw new ForbiddenException(
          'Nasabah hanya dapat mengakses data miliknya sendiri',
        );
      }
    } else {
      throw new ForbiddenException('Role tidak memiliki akses');
    }

    const [setoran, penukaran] = await Promise.all([
      this.setoran(
        `/setoran?nasabahId=${encodeURIComponent(id)}`,
        'GET',
        undefined,
        token,
      ),
      this.penukaran(
        `/penukaran?nasabahId=${encodeURIComponent(id)}`,
        'GET',
        undefined,
        token,
      ),
    ]);

    return {
      nasabah,
      setoran,
      penukaran,
    };
  }
}
