// src/aerolineas/aerolineas.service.ts
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { Aerolinea } from './aerolinea.entity';
import { CreateAerolineaDto } from './dto/create-aerolinea.dto';
import { UpdateAerolineaDto } from './dto/update-aerolinea.dto';

@Injectable()
export class AerolineasService {
  constructor(
    @InjectRepository(Aerolinea)
    private readonly aerolineaRepository: Repository<Aerolinea>,
  ) {}

  /**
   * "LATAM Airlines" → "latam-airlines"
   *
   * Es `static` a propósito: VuelosService la va a reutilizar en la página 6
   * para generar el slug de los vuelos, sin tener que inyectar todo
   * AerolineasService solo por una función de texto.
   */
  static generarSlug(texto: string): string {
    return texto
      .toLowerCase()
      .normalize('NFD') // separa cada letra de su tilde
      .replace(/[̀-ͯ]/g, '') // elimina las tildes sueltas
      .replace(/[^a-z0-9]+/g, '-') // todo lo demás pasa a guion
      .replace(/^-+|-+$/g, ''); // sin guiones al principio ni al final
  }

  async create(dto: CreateAerolineaDto): Promise<Aerolinea> {
    const name = dto.name.trim();
    const slug = dto.slug?.trim() || AerolineasService.generarSlug(name);

    if (!slug) {
      throw new BadRequestException('El nombre debe incluir letras o números');
    }

    const existente = await this.aerolineaRepository.findOne({
      where: [{ name }, { slug }],
    });
    if (existente) {
      throw new ConflictException(
        existente.slug === slug
          ? `Ya existe una aerolínea con el slug "${slug}"`
          : `Ya existe una aerolínea llamada "${name}"`,
      );
    }

    const aerolinea = this.aerolineaRepository.create({
      name,
      slug,
      description: dto.description?.trim() ?? '',
      isActive: dto.isActive ?? true,
    });
    return this.aerolineaRepository.save(aerolinea);
  }

  async findAll(): Promise<Aerolinea[]> {
    return this.aerolineaRepository.find({ order: { name: 'ASC' } });
  }

  async findOne(id: string): Promise<Aerolinea> {
    const aerolinea = await this.aerolineaRepository.findOne({ where: { id } });
    if (!aerolinea)
      throw new NotFoundException(`No existe una aerolínea con el id ${id}`);
    return aerolinea;
  }

  /** Buscar por slug es lo que usa un frontend para /vuelos/aerolinea/latam-airlines */
  async findBySlug(slug: string): Promise<Aerolinea> {
    const aerolinea = await this.aerolineaRepository.findOne({
      where: { slug },
    });
    if (!aerolinea)
      throw new NotFoundException(
        `No existe una aerolínea con el slug "${slug}"`,
      );
    return aerolinea;
  }

  async update(id: string, dto: UpdateAerolineaDto): Promise<Aerolinea> {
    const aerolinea = await this.findOne(id);

    if (dto.name) {
      const name = dto.name.trim();
      // Not(id) = "otra aerolínea distinta de esta". Evita el falso conflicto
      // al guardar sin cambiar el nombre.
      const ocupado = await this.aerolineaRepository.findOne({
        where: { name, id: Not(id) },
      });
      if (ocupado)
        throw new ConflictException(
          `Ya existe una aerolínea llamada "${name}"`,
        );
      aerolinea.name = name;

      // Si cambió el nombre y no mandaron slug explícito, lo regeneramos.
      if (!dto.slug) {
        const nuevo = AerolineasService.generarSlug(name);
        if (!nuevo)
          throw new BadRequestException(
            'El nombre debe incluir letras o números',
          );
        const repetido = await this.aerolineaRepository.findOne({
          where: { slug: nuevo, id: Not(id) },
        });
        if (repetido)
          throw new ConflictException(
            `Ya existe una aerolínea con el slug "${nuevo}"`,
          );
        aerolinea.slug = nuevo;
      }
    }

    if (dto.slug) {
      const slug = dto.slug.trim();
      const ocupado = await this.aerolineaRepository.findOne({
        where: { slug, id: Not(id) },
      });
      if (ocupado)
        throw new ConflictException(
          `Ya existe una aerolínea con el slug "${slug}"`,
        );
      aerolinea.slug = slug;
    }

    if (dto.description !== undefined)
      aerolinea.description = dto.description.trim();
    if (dto.isActive !== undefined) aerolinea.isActive = dto.isActive;

    return this.aerolineaRepository.save(aerolinea);
  }

  async remove(id: string): Promise<void> {
    // Pedimos la relación para poder contar los vuelos.
    const aerolinea = await this.aerolineaRepository.findOne({
      where: { id },
      relations: ['vuelos'],
    });

    if (!aerolinea)
      throw new NotFoundException(`No existe una aerolínea con el id ${id}`);

    if (aerolinea.vuelos.length > 0) {
      throw new ConflictException(
        `No se puede eliminar: la aerolínea tiene ${aerolinea.vuelos.length} vuelo(s). ` +
          'Desactívala o reasigna sus vuelos primero.',
      );
    }
    await this.aerolineaRepository.remove(aerolinea);
  }
}
