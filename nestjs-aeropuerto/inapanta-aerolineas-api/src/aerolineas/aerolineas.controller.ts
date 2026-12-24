// src/aerolineas/aerolineas.controller.ts
import {
  Body,
  Controller,
  Delete,
  Get,
  HttpCode,
  HttpStatus,
  Param,
  ParseUUIDPipe,
  Patch,
  Post,
} from '@nestjs/common';
import { AerolineasService } from './aerolineas.service';
import { CreateAerolineaDto } from './dto/create-aerolinea.dto';
import { UpdateAerolineaDto } from './dto/update-aerolinea.dto';

@Controller('aerolineas')
export class AerolineasController {
  constructor(private readonly aerolineasService: AerolineasService) {}

  @Post()
  create(@Body() dto: CreateAerolineaDto) {
    return this.aerolineasService.create(dto);
  }

  @Get()
  findAll() {
    return this.aerolineasService.findAll();
  }

  // Estática antes que :id
  @Get('slug/:slug')
  findBySlug(@Param('slug') slug: string) {
    return this.aerolineasService.findBySlug(slug);
  }

  @Get(':id')
  findOne(@Param('id', ParseUUIDPipe) id: string) {
    return this.aerolineasService.findOne(id);
  }

  @Patch(':id')
  update(
    @Param('id', ParseUUIDPipe) id: string,
    @Body() dto: UpdateAerolineaDto,
  ) {
    return this.aerolineasService.update(id, dto);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  remove(@Param('id', ParseUUIDPipe) id: string) {
    return this.aerolineasService.remove(id);
  }
}
