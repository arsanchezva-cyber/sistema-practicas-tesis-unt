import { IsEmail, IsString, MinLength, MaxLength, IsOptional, IsEnum, Matches } from 'class-validator';

export class LoginDto {
  @IsEmail({}, { message: 'Correo electrónico inválido' })
  email: string;

  @IsString()
  @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
  password: string;
}

export class RegisterDto {
  @IsEmail({}, { message: 'Correo electrónico inválido' })
  email: string;

  @IsString()
  @MinLength(6, { message: 'La contraseña debe tener al menos 6 caracteres' })
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, {
    message: 'La contraseña debe contener al menos una mayúscula, una minúscula y un número',
  })
  password: string;

  @IsString()
  @MinLength(2, { message: 'Los nombres deben tener al menos 2 caracteres' })
  nombres: string;

  @IsString()
  @MinLength(2, { message: 'Los apellidos deben tener al menos 2 caracteres' })
  apellidos: string;

  @IsEnum(['admin', 'coordinador', 'docente', 'estudiante', 'empresa'], {
    message: 'Rol inválido',
  })
  rol: string;

  @IsOptional()
  @IsString()
  codigoUniversitario?: string;

  @IsOptional()
  @IsString()
  escuela?: string;
}