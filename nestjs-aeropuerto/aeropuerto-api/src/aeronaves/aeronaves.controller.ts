// src/aeronaves/aeronaves.controller.ts
import {
  Body, Controller, Delete, Get, HttpCode, HttpStatus,
  Param, ParseUUIDPipe, Patch, Post, Put, Query,
} from '@nestjs/common';
import { AeronavesService } from './aeronaves.service';
import { CreateAeronaveDto } from './dto/create-aeronave.dto';
import { UpdateAeronaveDto } from './dto/update-aeronave.dto';
import { FiltroAeronavesDto } from './dto/filtro-aeronaves.dto';

@Controller('aeronaves')
export class AeronavesController {
  constructor(private readonly aeronavesService: AeronavesService) {}

  // POST /aeronaves
  @Post()
  create(@Body() dto: CreateAeronaveDto) {
    return this.aeronavesService.create(dto);
  }

  // GET /aeronaves?fabricante=Airbus&anioMin=2019&disponible=true&ordenarPor=precio&orden=DESC
  @Get()
  findAll(@Query() filtro: FiltroAeronavesDto) {
    return this.aeronavesService.findAll(filtro);
  }

  // GET /aeronaves/resumen   ← ESTÁTICA: va antes que /:id (página 1, sección 7)
  @Get('resumen')
  resumen() {
    return this.aeronavesService.resumen();
  }

  // GET /aeronaves/matricula/HC-CGA   ← también estática en su primer segmento
  @Get('matricula/:matricula')
  findByMatricula(@Param('matricula') matricula: string) {
    return this.aeronavesService.findByMatricula(matricula);
  }

  // GET /aeronaves/:id
  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.aeronavesService.findOne(id);
  }

  // PATCH /aeronaves/:id — modifica solo los campos enviados
  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAeronaveDto,
  ) {
    return this.aeronavesService.update(id, dto);
  }

  // PUT /aeronaves/:id — reemplaza la aeronave completo
  @Put(':id')
  replace(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: CreateAeronaveDto,   // exige TODOS los campos, igual que al crear
  ) {
    return this.aeronavesService.replace(id, dto);
  }

  // DELETE /aeronaves/:id
  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)   // 204
  remove(@Param('id', ParseUUIDPipe) id: string) {
    this.aeronavesService.remove(id);
  }
}