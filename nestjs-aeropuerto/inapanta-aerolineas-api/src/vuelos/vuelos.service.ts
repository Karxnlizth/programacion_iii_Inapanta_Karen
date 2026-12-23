// src/vuelos/vuelos.service.ts
import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Not, Repository } from 'typeorm';
import { Vuelo } from './vuelo.entity';
import { Aerolinea } from '../aerolineas/aerolinea.entity';
import { Pasajero } from '../pasajeros/pasajero.entity';
import { CreateVueloDto } from './dto/create-vuelo.dto';
import { UpdateVueloDto } from './dto/update-vuelo.dto';
import { AerolineasService } from '../aerolineas/aerolineas.service';

@Injectable()
export class VuelosService {
  constructor(
    @InjectRepository(Vuelo)
    private readonly vueloRepository: Repository<Vuelo>,

    @InjectRepository(Aerolinea)
    private readonly aerolineaRepository: Repository<Aerolinea>,

    @InjectRepository(Pasajero)
    private readonly pasajeroRepository: Repository<Pasajero>,
  ) {}

  private async buscarAerolinea(aerolineaId: string): Promise<Aerolinea> {
    const aerolinea = await this.aerolineaRepository.findOne({
      where: { id: aerolineaId },
    });
    if (!aerolinea) {
      throw new NotFoundException(
        `No existe una aerolínea con el id ${aerolineaId}`,
      );
    }
    return aerolinea;
  }

  private async buscarPasajero(pasajeroId: string): Promise<Pasajero> {
    const pasajero = await this.pasajeroRepository.findOne({
      where: { id: pasajeroId },
    });
    if (!pasajero) {
      throw new NotFoundException(
        `No existe un pasajero con el id ${pasajeroId}`,
      );
    }
    return pasajero;
  }

  /**
   * Dos vuelos pueden llamarse igual, pero el slug es UNIQUE.
   * Si "vuelo-quito-a-guayaquil" ya existe, probamos "-2", "-3"...
   * El `idActual` permite reutilizar esto al editar: el vuelo no debe
   * chocar consigo mismo.
   */
  private async slugUnico(title: string, idActual?: string): Promise<string> {
    const base = AerolineasService.generarSlug(title) || 'vuelo';
    let slug = base;
    let n = 2;
    while (
      await this.vueloRepository.findOne({
        where: idActual ? { slug, id: Not(idActual) } : { slug },
      })
    ) {
      slug = `${base}-${n++}`;
    }
    return slug;
  }

  async create(dto: CreateVueloDto): Promise<Vuelo> {
    const aerolinea = await this.buscarAerolinea(dto.aerolineaId);
    const pasajero = dto.pasajeroId
      ? await this.buscarPasajero(dto.pasajeroId)
      : null;

    const vuelo = this.vueloRepository.create({
      title: dto.title.trim(),
      slug: await this.slugUnico(dto.title),
      content: dto.content,
      published: dto.published ?? false,
      aerolinea,
      pasajero,
    });
    return this.vueloRepository.save(vuelo);
  }

  async findAll(): Promise<Vuelo[]> {
    // Sin `relations`: aerolinea y pasajero vienen solos porque son eager.
    return this.vueloRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<Vuelo> {
    const vuelo = await this.vueloRepository.findOne({ where: { id } });
    if (!vuelo)
      throw new NotFoundException(`No existe un vuelo con el id ${id}`);
    return vuelo;
  }

  async findBySlug(slug: string): Promise<Vuelo> {
    const vuelo = await this.vueloRepository.findOne({ where: { slug } });
    if (!vuelo)
      throw new NotFoundException(`No existe un vuelo con el slug "${slug}"`);
    return vuelo;
  }

  async update(id: string, dto: UpdateVueloDto): Promise<Vuelo> {
    const vuelo = await this.findOne(id);

    if (dto.aerolineaId)
      vuelo.aerolinea = await this.buscarAerolinea(dto.aerolineaId);
    if (dto.pasajeroId)
      vuelo.pasajero = await this.buscarPasajero(dto.pasajeroId);

    if (dto.title !== undefined) {
      vuelo.title = dto.title.trim();
      vuelo.slug = await this.slugUnico(dto.title, id);
    }
    if (dto.content !== undefined) vuelo.content = dto.content;
    if (dto.published !== undefined) vuelo.published = dto.published;

    return this.vueloRepository.save(vuelo);
  }

  async remove(id: string): Promise<void> {
    const vuelo = await this.findOne(id);
    await this.vueloRepository.remove(vuelo);
  }
}
