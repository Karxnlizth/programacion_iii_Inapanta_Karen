// src/vehiculos/dto/filtro-vehiculos.dto.ts
import { Transform, Type } from 'class-transformer';
import { IsBoolean, IsIn, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class FiltroVehiculosDto {
  @IsOptional()
  @IsString()
  marca?: string;

  /**
   * Todo lo que llega por la URL es texto: ?anio=2020 entrega "2020".
   * @Type(() => Number) le dice a class-transformer que lo convierta ANTES
   * de que @IsInt() lo valide. Sin esto, @IsInt() siempre fallaría.
   */
  @IsOptional()
  @Type(() => Number)
  @IsInt()
  @Min(1900)
  anioMin?: number;

  @IsOptional()
  @Type(() => Number)
  @IsInt()
  anioMax?: number;

  /**
   * Los booleanos por URL son peores: "false" es un string no vacío, así que
   * Boolean("false") da true. Hay que compararlo explícitamente.
   */
  @IsOptional()
  @Transform(({ value }) => value === 'true' || value === true)
  @IsBoolean()
  disponible?: boolean;

  @IsOptional()
  @IsString()
  buscar?: string;

  @IsOptional()
  @IsIn(['placa', 'marca', 'anio', 'precio'], {
    message: 'ordenarPor debe ser: placa, marca, anio o precio',
  })
  ordenarPor?: 'placa' | 'marca' | 'anio' | 'precio';

  @IsOptional()
  @IsIn(['ASC', 'DESC'])
  orden?: 'ASC' | 'DESC';
}