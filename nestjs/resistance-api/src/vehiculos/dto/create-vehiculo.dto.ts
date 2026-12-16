// src/vehiculos/dto/create-vehiculo.dto.ts
import {
  IsBoolean, IsInt, IsNumber, IsOptional, IsString,
  Length, Matches, Max, Min,
} from 'class-validator';

export class CreateVehiculoDto {
  /** Placa ecuatoriana: 3 letras, un guion opcional y 3 o 4 dígitos. Ej: PBA-1234 */
  @IsString()
  @Matches(/^[A-Z]{3}-?\d{3,4}$/, {
    message: 'La placa debe tener el formato ABC-1234 (3 letras y 3 o 4 dígitos)',
  })
  placa: string;

  @IsString()
  @Length(2, 40, { message: 'La marca debe tener entre 2 y 40 caracteres' })
  marca: string;

  @IsString()
  @Length(1, 40)
  modelo: string;

  @IsInt({ message: 'El año debe ser un número entero' })
  @Min(1900)
  @Max(2100)
  anio: number;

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