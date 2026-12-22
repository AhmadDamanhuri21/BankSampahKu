import {
  IsInt,
  IsString,
  IsUUID,
  Min,
  MaxLength,
  IsOptional,
} from 'class-validator';

export class DebitPointsDto {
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
