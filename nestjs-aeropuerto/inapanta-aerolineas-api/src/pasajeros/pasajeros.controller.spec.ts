import { Test, TestingModule } from '@nestjs/testing';
import { PasajerosController } from './pasajeros.controller';
import { PasajerosService } from './pasajeros.service';

describe('PasajerosController', () => {
  let instancia: PasajerosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [PasajerosController],
      providers: [{ provide: PasajerosService, useValue: {} }],
    }).compile();

    instancia = module.get<PasajerosController>(PasajerosController);
  });

  it('should be defined', () => {
    expect(instancia).toBeDefined();
  });
});
