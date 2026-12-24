import { Transform } from 'class-transformer';
import {
  IsBoolean, IsInt, IsNumber, IsOptional, IsString,
  Length, Matches, Max, Min,
} from 'class-validator';

export class CreateAeronaveDto {
  /** Matrícula ecuatoriana de aeronave: HC, un guion opcional y 3 letras. Ej: HC-CGA */
  @Transform(({ value }) => (typeof value === 'string' ? value.trim().toUpperCase() : value))
  @IsString()
  @Matches(/^HC-?[A-Z]{3}$/, {
    message: 'La matrícula debe tener el formato HC-ABC (HC y 3 letras)',
  })
  matricula: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @Length(2, 40, { message: 'La fabricante debe tener entre 2 y 40 caracteres' })
  fabricante: string;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @Length(1, 40)
  modelo: string;

  @IsInt({ message: 'El año debe ser un número entero' })
  @Min(1900)
  @Max(2100)
  anio: number;

  @Transform(({ value }) => (typeof value === 'string' ? value.trim() : value))
  @IsString()
  @Length(3, 20)
  color: string;

  @IsNumber({ maxDecimalPlaces: 2 }, { message: 'El precio admite máximo 2 decimales' })
  @Min(0)
  precio: number;

  /** Opcional: si no se envía, el servicio lo pone en true. */
  @IsOptional()
  @IsBoolean()
  disponible?: boolean;
}