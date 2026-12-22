import {
  IsString,
  IsOptional,
  IsInt,
  IsBoolean,
  Min,
  MaxLength,
} from 'class-validator';

export class CreateHadiahDto {
  @IsString()
  @MaxLength(100)
  namaHadiah: string;

  @IsOptional()
  @IsString()
  deskripsi?: string;

  @IsInt()
  @Min(1)
  poinDibutuhkan: number;

  @IsInt()
  @Min(0)
  stok: number;

  @IsOptional()
  @IsBoolean()
  aktif?: boolean;
}
