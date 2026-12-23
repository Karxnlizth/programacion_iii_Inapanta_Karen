// src/vuelos/dto/create-vuelo.dto.ts
import { Transform } from 'class-transformer';
import {
  IsBoolean,
  IsOptional,
  IsString,
  IsUUID,
  Length,
} from 'class-validator';

export class CreateVueloDto {
  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @Length(5, 200, { message: 'El título debe tener entre 5 y 200 caracteres' })
  title!: string;

  @Transform(({ value }: { value: unknown }) =>
    typeof value === 'string' ? value.trim() : value,
  )
  @IsString()
  @Length(10, 50000, {
    message: 'El contenido debe tener al menos 10 caracteres',
  })
  content!: string;

  /**
   * El cliente envía el ID, no el objeto. El servicio lo resuelve a una
   * entidad real — y de paso comprueba que exista.
   */
  @IsUUID('4', { message: 'aerolineaId debe ser un UUID válido' })
  aerolineaId!: string;

  @IsOptional()
  @IsUUID('4', { message: 'pasajeroId debe ser un UUID válido' })
  pasajeroId?: string;

  @IsOptional()
  @IsBoolean()
  published?: boolean;
}
