import { IsString, IsInt, IsDateString, IsOptional, Min, Max, IsEnum, IsUrl } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateOfertaDto {
  @IsInt()
  empresaId: number;

  @IsString()
  titulo: string;

  @IsString()
  descripcion: string;

  @IsOptional()
  @IsString()
  requisitos?: string;

  @IsDateString()
  fechaInicio: string;

  @IsDateString()
  fechaFin: string;

  @IsInt()
  @Min(1)
  horasRequeridas: number;

  @IsInt()
  @Min(1)
  vacantes: number;
}

export class UpdateOfertaDto {
  @IsOptional()
  @IsString()
  titulo?: string;

  @IsOptional()
  @IsString()
  descripcion?: string;

  @IsOptional()
  @IsString()
  requisitos?: string;

  @IsOptional()
  @IsDateString()
  fechaInicio?: string;

  @IsOptional()
  @IsDateString()
  fechaFin?: string;

  @IsOptional()
  @IsInt()
  @Min(1)
  horasRequeridas?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  vacantes?: number;

  @IsOptional()
  @IsEnum(['activa', 'cerrada', 'cancelada'])
  estado?: string;
}

export class CreatePostulacionDto {
  @IsInt()
  ofertaId: number;

  @IsInt()
  estudianteId: number;
}

export class RegistrarInformeDto {
  @IsInt()
  practicaId: number;

  @IsInt()
  @Min(1)
  numeroInforme: number;

  @IsDateString()
  fecha: string;

  @IsString()
  descripcion: string;

  @IsInt()
  @Min(1)
  horas: number;

  @IsOptional()
  @IsUrl()
  archivoUrl?: string;
}