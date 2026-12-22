import { Resolver, Query, Args, Context } from '@nestjs/graphql';
import {
  UseGuards,
  UnauthorizedException,
} from '@nestjs/common';
import type { Request } from 'express';

import { GatewayService } from '../gateway/gateway.service';
import { JwtAuthGuard } from '../auth/jwt-auth.guard';
import { NasabahLengkapGraphType } from './nasabah.type';

interface AuthenticatedUser {
  sub: string;
  role: 'ADMIN_PETUGAS' | 'NASABAH';
}

interface AuthenticatedRequest extends Request {
  user?: AuthenticatedUser;
}

interface GraphQLContext {
  req: AuthenticatedRequest;
}

interface DetailSetoranData {
  id: string;
  beratKg: string | number;
  poinPerKgSnapshot: number;
  totalPoin: number;
  jenisSampah?: {
    namaSampah: string;
  } | null;
}

interface SetoranData {
  id: string;
  tanggalSetoran: string | Date;
  totalPoin: number;
  status: string;
  detailSetoran: DetailSetoranData[];
}

interface PenukaranData {
  id: string;
  tanggalPenukaran: string | Date;
  jumlah: number;
  poinPerItemSnapshot: number;
  totalPoin: number;
  status: string;
  hadiah?: {
    namaHadiah: string;
  } | null;
}

@Resolver()
export class NasabahResolver {
  constructor(private readonly gateway: GatewayService) {}

  @Query(() => NasabahLengkapGraphType, { nullable: true })
  @UseGuards(JwtAuthGuard)
  async nasabahLengkap(
    @Args('id') id: string,
    @Context() context: GraphQLContext,
  ) {
    const user = context.req.user;

    if (!user) {
      throw new UnauthorizedException(
        'Informasi pengguna tidak ditemukan',
      );
    }

    const data = await this.gateway.nasabahLengkap(
      id,
      context.req.headers.authorization,
      user,
    );

    const setoran = (data.setoran ?? []) as SetoranData[];
    const penukaran = (data.penukaran ?? []) as PenukaranData[];

    return {
      nasabah: data.nasabah,
      wallet: data.nasabah.wallet,

      setoran: setoran.map((item) => ({
        ...item,
        tanggalSetoran: new Date(
          item.tanggalSetoran,
        ).toISOString(),
        detailSetoran: (item.detailSetoran ?? []).map((detail) => ({
          ...detail,
          beratKg: Number(detail.beratKg),
        })),
      })),

      penukaran: penukaran.map((item) => ({
        ...item,
        tanggalPenukaran: new Date(
          item.tanggalPenukaran,
        ).toISOString(),
      })),
    };
  }
}
