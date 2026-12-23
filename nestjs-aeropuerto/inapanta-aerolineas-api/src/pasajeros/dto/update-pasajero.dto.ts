// src/pasajeros/dto/update-pasajero.dto.ts
import { PartialType } from '@nestjs/mapped-types';
import { CreatePasajeroDto } from './create-pasajero.dto';

/** Todos los campos de CreatePasajeroDto, opcionales, con sus mismas validaciones. */
export class UpdatePasajeroDto extends PartialType(CreatePasajeroDto) {}
