import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MinLength,
} from 'class-validator';

export class LoginDto {
  @IsEmail({}, {
    message: 'Format email tidak valid',
  })
  @IsNotEmpty({
    message: 'Email wajib diisi',
  })
  email: string;

  @IsString({
    message: 'Password harus berupa teks',
  })
  @IsNotEmpty({
    message: 'Password wajib diisi',
  })
  @MinLength(8, {
    message: 'Password minimal 8 karakter',
  })
  password: string;
}
