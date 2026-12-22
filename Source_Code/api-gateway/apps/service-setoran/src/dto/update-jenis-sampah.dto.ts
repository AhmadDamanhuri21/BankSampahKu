import {
  IsBoolean,
  IsInt,
  IsOptional,
  IsString,
  MaxLength,
  Min,
  IsNotEmpty,
} from 'class-validator';

export class UpdateJenisSampahDto {
  @IsOptional()
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  namaSampah?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  poinPerKg?: number;

  @IsOptional()
  @IsBoolean()
  aktif?: boolean;
}
