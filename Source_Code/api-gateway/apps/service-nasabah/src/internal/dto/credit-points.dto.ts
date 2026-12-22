import {
  IsInt,
  IsString,
  IsUUID,
  Min,
  MaxLength,
  IsOptional,
} from 'class-validator';

export class CreditPointsDto {
  @IsUUID()
  referenceId: string;

  @IsInt()
  @Min(1)
  jumlahPoin: number;

  @IsOptional()
  @IsString()
  @MaxLength(500)
  keterangan?: string;
}
