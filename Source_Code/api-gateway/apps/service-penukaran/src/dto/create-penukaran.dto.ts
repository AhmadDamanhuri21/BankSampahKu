import {
  IsUUID,
  IsInt,
  Min,
} from 'class-validator';

export class CreatePenukaranDto {
  @IsUUID()
  nasabahId: string;

  @IsUUID()
  hadiahId: string;

  @IsInt()
  @Min(1)
  jumlah: number;
}
