import { Field, ObjectType, Int, Float } from '@nestjs/graphql';

@ObjectType()
export class NasabahGraphType {
  @Field()
  id: string;

  @Field()
  nama: string;

  @Field({ nullable: true })
  alamat?: string;

  @Field({ nullable: true })
  noHp?: string;
}

@ObjectType()
export class WalletGraphType {
  @Field(() => Int)
  saldoPoin: number;
}

@ObjectType()
export class JenisSampahGraphType {
  @Field()
  namaSampah: string;
}

@ObjectType()
export class DetailSetoranGraphType {
  @Field()
  id: string;

  @Field(() => Float)
  beratKg: number;

  @Field(() => Int)
  poinPerKgSnapshot: number;

  @Field(() => Int)
  totalPoin: number;

  @Field(() => JenisSampahGraphType, { nullable: true })
  jenisSampah?: JenisSampahGraphType;
}

@ObjectType()
export class SetoranGraphType {
  @Field()
  id: string;

  @Field()
  tanggalSetoran: string;

  @Field(() => Int)
  totalPoin: number;

  @Field()
  status: string;

  @Field(() => [DetailSetoranGraphType])
  detailSetoran: DetailSetoranGraphType[];
}

@ObjectType()
export class HadiahGraphType {
  @Field()
  namaHadiah: string;
}

@ObjectType()
export class PenukaranGraphType {
  @Field()
  id: string;

  @Field()
  tanggalPenukaran: string;

  @Field(() => Int)
  jumlah: number;

  @Field(() => Int)
  poinPerItemSnapshot: number;

  @Field(() => Int)
  totalPoin: number;

  @Field()
  status: string;

  @Field(() => HadiahGraphType, { nullable: true })
  hadiah?: HadiahGraphType;
}

@ObjectType()
export class NasabahLengkapGraphType {
  @Field(() => NasabahGraphType)
  nasabah: NasabahGraphType;

  @Field(() => WalletGraphType, { nullable: true })
  wallet?: WalletGraphType;

  @Field(() => [SetoranGraphType])
  setoran: SetoranGraphType[];

  @Field(() => [PenukaranGraphType])
  penukaran: PenukaranGraphType[];
}
