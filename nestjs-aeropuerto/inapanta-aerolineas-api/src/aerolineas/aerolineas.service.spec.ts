import { Test, TestingModule } from '@nestjs/testing';
import { AerolineasService } from './aerolineas.service';
import { getRepositoryToken } from '@nestjs/typeorm';
import { Aerolinea } from './aerolinea.entity';

describe('AerolineasService', () => {
  let instancia: AerolineasService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        AerolineasService,
        { provide: getRepositoryToken(Aerolinea), useValue: {} },
      ],
    }).compile();

    instancia = module.get<AerolineasService>(AerolineasService);
  });

  it('should be defined', () => {
    expect(instancia).toBeDefined();
  });
});
