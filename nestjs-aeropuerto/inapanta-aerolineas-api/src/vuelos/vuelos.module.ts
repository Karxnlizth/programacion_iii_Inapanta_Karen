// src/vuelos/vuelos.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { VuelosService } from './vuelos.service';
import { VuelosController } from './vuelos.controller';
import { Vuelo } from './vuelo.entity';
import { Aerolinea } from '../aerolineas/aerolinea.entity';
import { Pasajero } from '../pasajeros/pasajero.entity';

@Module({
  // Tres repositorios: el propio y los dos que el servicio necesita resolver.
  imports: [TypeOrmModule.forFeature([Vuelo, Aerolinea, Pasajero])],
  controllers: [VuelosController],
  providers: [VuelosService],
  exports: [VuelosService],
})
export class VuelosModule {}
