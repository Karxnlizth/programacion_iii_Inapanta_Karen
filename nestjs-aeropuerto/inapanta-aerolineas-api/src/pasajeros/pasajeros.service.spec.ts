import { Test, TestingModule } from '@nestjs/testing';
import { PasajerosService } from './pasajeros.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Pasajero } from './pasajero.entity';

describe('PasajerosService', () => {
  let instancia: PasajerosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        PasajerosService,
        { provide: getRepositoryToken(Pasajero), useValue: {} },
      ],
    }).compile();

    instancia = module.get<PasajerosService>(PasajerosService);
  });

  it('should be defined', () => {
    expect(instancia).toBeDefined();
  });
});
