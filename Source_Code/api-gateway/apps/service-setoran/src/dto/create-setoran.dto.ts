import {
  IsArray,
  IsNumber,
  IsUUID,
  Min,
  Max,
  ValidateNested,
  ArrayMinSize,
} from 'class-validator';
import { Type } from 'class-transformer';

export class DetailSetoranDto {
  @IsUUID()
  jenisSampahId: string;

  @Type(() => Number)
  @IsNumber({ maxDecimalPlaces: 3 })
  @Min(0.001)
  @Max(9999999.999)
  beratKg: number;
}

export class CreateSetoranDto {
  @IsUUID()
  nasabahId: string;

  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => DetailSetoranDto)
  detailSetoran: DetailSetoranDto[];
}