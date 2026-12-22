import {
  IsString,
  IsOptional,
  IsInt,
  IsBoolean,
  Min,
  MaxLength,
} from 'class-validator';

export class UpdateHadiahDto {
  @IsOptional()
  @IsString()
  @MaxLength(100)
  namaHadiah?: string;

  @IsOptional()
  @IsString()
  deskripsi?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  poinDibutuhkan?: number;

  @IsOptional()
  @IsInt()
  @Min(0)
  stok?: number;

  @IsOptional()
  @IsBoolean()
  aktif?: boolean;
}
