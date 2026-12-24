// src/aeronaves/dto/filtro-aeronaves.dto.ts
import { Transform, Type } from 'class-transformer';
import { IsBoolean, IsIn, IsInt, IsOptional, IsString, Min } from 'class-validator';

export class FiltroAeronavesDto {
  @IsOptional()
  @IsString()
  fabricante?: string;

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
  @Transform(({ value }) => value === 'true' ? true : value === 'false' ? false : value)
  @IsBoolean()
  disponible?: boolean;

  @IsOptional()
  @IsString()
  buscar?: string;

  @IsOptional()
  @IsIn(['matricula', 'fabricante', 'anio', 'precio'], {
    message: 'ordenarPor debe ser: matricula, fabricante, anio o precio',
  })
  ordenarPor?: 'matricula' | 'fabricante' | 'anio' | 'precio';

  @IsOptional()
  @IsIn(['ASC', 'DESC'])
  orden?: 'ASC' | 'DESC';
}