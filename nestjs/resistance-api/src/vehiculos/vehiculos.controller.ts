// src/vehiculos/vehiculos.controller.ts
import {
  Body, Controller, Delete, Get, HttpCode, HttpStatus,
  Param, ParseUUIDPipe, Patch, Post, Put, Query,
} from '@nestjs/common';
import { VehiculosService } from './vehiculos.service';
import { CreateVehiculoDto } from './dto/create-vehiculo.dto';
import { UpdateVehiculoDto } from './dto/update-vehiculo.dto';
import { FiltroVehiculosDto } from './dto/filtro-vehiculos.dto';

@Controller('vehiculos')
export class VehiculosController {
  constructor(private readonly vehiculosService: VehiculosService) {}

  // POST /vehiculos
  @Post()
  create(@Body() dto: CreateVehiculoDto) {
    return this.vehiculosService.create(dto);
  }

  // GET /vehiculos?marca=Toyota&anioMin=2019&disponible=true&ordenarPor=precio&orden=DESC
  @Get()
  findAll(@Query() filtro: FiltroVehiculosDto) {
    return this.vehiculosService.findAll(filtro);
  }

  // GET /vehiculos/resumen   ← ESTÁTICA: va antes que /:id (página 1, sección 7)
  @Get('resumen')
  resumen() {
    return this.vehiculosService.resumen();
  }

  // GET /vehiculos/placa/PBA-1234   ← también estática en su primer segmento
  @Get('placa/:placa')
  findByPlaca(@Param('placa') placa: string) {
    return this.vehiculosService.findByPlaca(placa);
  }

  // GET /vehiculos/:id
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.vehiculosService.findOne(id);
  }

  // PATCH /vehiculos/:id — modifica solo los campos enviados
  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateVehiculoDto,
  ) {
    return this.vehiculosService.update(id, dto);
  }

  // PUT /vehiculos/:id — reemplaza el vehículo completo
  @Put(':id')
  replace(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: CreateVehiculoDto,   // exige TODOS los campos, igual que al crear
  ) {
    return this.vehiculosService.replace(id, dto);
  }

  // DELETE /vehiculos/:id
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)   // 204
  remove(@Param('id', ParseUUIDPipe) id: string) {
    this.vehiculosService.remove(id);
  }
}