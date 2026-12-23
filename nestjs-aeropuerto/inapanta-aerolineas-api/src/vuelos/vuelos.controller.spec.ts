import { Test, TestingModule } from '@nestjs/testing';
import { VuelosController } from './vuelos.controller';
import { VuelosService } from './vuelos.service';

describe('VuelosController', () => {
  let instancia: VuelosController;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      controllers: [VuelosController],
      providers: [{ provide: VuelosService, useValue: {} }],
    }).compile();

    instancia = module.get<VuelosController>(VuelosController);
  });

  it('should be defined', () => {
    expect(instancia).toBeDefined();
  });
});
