import { Module } from '@nestjs/common';
import { AeronavesController } from './aeronaves.controller';
import { AeronavesService } from './aeronaves.service';

@Module({
  controllers: [AeronavesController],
  providers: [AeronavesService]
})
export class AeronavesModule {}
