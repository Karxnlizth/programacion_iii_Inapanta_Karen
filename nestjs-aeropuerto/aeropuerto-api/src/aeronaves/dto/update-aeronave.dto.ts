// src/aeronaves/dto/update-aeronave.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreateAeronaveDto } from './create-aeronave.dto';

/**
 * PartialType toma CreateAeronaveDto y fabricante TODOS sus campos como opcionales,
 * conservando sus validaciones. Si un campo se envía, se valida igual que al
 * crear; si no se envía, se ignora.
 *
 * Esto es exactamente la semántica de PATCH que viste en la página 1, y nos
 * ahorra duplicar los nueve decoradores del DTO de creación.
 */
export class UpdateAeronaveDto extends PartialType(CreateAeronaveDto) {}