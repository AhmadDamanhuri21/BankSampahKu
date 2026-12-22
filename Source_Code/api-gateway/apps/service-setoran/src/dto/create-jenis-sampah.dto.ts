import {
  IsBoolean,
  IsInt,
  IsNotEmpty,
  IsOptional,
  IsString,
  MaxLength,
  Min,
} from 'class-validator';

export class CreateJenisSampahDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  namaSampah: string;

  @IsInt()
  @Min(1)
  poinPerKg: number;

  @IsOptional()
  @IsBoolean()
  aktif?: boolean;
}
