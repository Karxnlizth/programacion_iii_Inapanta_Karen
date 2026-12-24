import { Test, TestingModule } from '@nestjs/testing';
import { VuelosService } from './vuelos.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Vuelo } from './vuelo.entity';
import { Aerolinea } from '../aerolineas/aerolinea.entity';
import { Pasajero } from '../pasajeros/pasajero.entity';

describe('VuelosService', () => {
  let instancia: VuelosService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        VuelosService,
        { provide: getRepositoryToken(Vuelo), useValue: {} },
        { provide: getRepositoryToken(Aerolinea), useValue: {} },
        { provide: getRepositoryToken(Pasajero), useValue: {} },
      ],
    }).compile();

    instancia = module.get<VuelosService>(VuelosService);
  });

  it('should be defined', () => {
    expect(instancia).toBeDefined();
  });
});
