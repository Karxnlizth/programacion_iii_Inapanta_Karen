// src/pasajeros/pasajeros.service.ts
import {
  ConflictException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Pasajero } from './pasajero.entity';
import { CreatePasajeroDto } from './dto/create-pasajero.dto';
import { UpdatePasajeroDto } from './dto/update-pasajero.dto';

const RONDAS_BCRYPT = 10;

@Injectable()
export class PasajerosService {
  constructor(
    @InjectRepository(Pasajero)
    private readonly pasajeroRepository: Repository<Pasajero>,
  ) {}

  // ── CREATE ───────────────────────────────────────────────────────────
  async create(dto: CreatePasajeroDto): Promise<Pasajero> {
    const email = dto.email.trim().toLowerCase();
    const username = dto.username.trim();

    // Comprobamos ANTES para poder dar un mensaje útil. Sin esto, el
    // UNIQUE de PostgreSQL lanzaría un error 500 con un texto ilegible
    // del driver ("duplicate key value violates unique constraint...").
    const existente = await this.pasajeroRepository.findOne({
      where: [{ email }, { username }], // un arreglo en `where` significa OR
    });

    if (existente) {
      throw new ConflictException(
        existente.email === email
          ? 'Ya existe un pasajero con ese correo'
          : 'Ese nombre de pasajero ya está tomado',
      );
    }

    const pasajero = this.pasajeroRepository.create({
      username,
      email,
      password: await bcrypt.hash(dto.password, RONDAS_BCRYPT),
      role: dto.role ?? 'user',
      isActive: dto.isActive ?? true,
    });

    const guardado = await this.pasajeroRepository.save(pasajero);

    // save() devuelve el objeto que le pasamos, que SÍ trae el hash.
    // Lo quitamos antes de devolverlo al controlador.
    delete (guardado as Partial<Pasajero>).password;
    return guardado;
  }

  // ── READ ─────────────────────────────────────────────────────────────
  /** En la página 10 este método pasa a recibir QueryDto y devolver paginado. */
  async findAll(): Promise<Pasajero[]> {
    return this.pasajeroRepository.find({ order: { createdAt: 'DESC' } });
  }

  async findOne(id: string): Promise<Pasajero> {
    const pasajero = await this.pasajeroRepository.findOne({ where: { id } });
    if (!pasajero) {
      throw new NotFoundException(`No existe un pasajero con el id ${id}`);
    }
    return pasajero;
  }

  /**
   * Usado por el login (página 7). Es el ÚNICO método que trae el hash,
   * porque la entidad marca password con select: false.
   */
  async findByEmailWithPassword(email: string): Promise<Pasajero | null> {
    return this.pasajeroRepository
      .createQueryBuilder('pasajero')
      .addSelect('pasajero.password')
      .where('pasajero.email = :email', { email: email.trim().toLowerCase() })
      .getOne();
  }

  // ── UPDATE ───────────────────────────────────────────────────────────
  async update(id: string, dto: UpdatePasajeroDto): Promise<Pasajero> {
    const pasajero = await this.findOne(id); // reutiliza el 404

    if (dto.email) {
      const email = dto.email.trim().toLowerCase();
      const ocupado = await this.pasajeroRepository.findOne({
        where: { email },
      });
      // El `ocupado.id !== id` permite "cambiar" el correo por el mismo.
      if (ocupado && ocupado.id !== id) {
        throw new ConflictException('Ya existe un pasajero con ese correo');
      }
      pasajero.email = email;
    }

    if (dto.username) {
      const username = dto.username.trim();
      const ocupado = await this.pasajeroRepository.findOne({
        where: { username },
      });
      if (ocupado && ocupado.id !== id) {
        throw new ConflictException('Ese nombre de pasajero ya está tomado');
      }
      pasajero.username = username;
    }

    // Si llega una contraseña nueva, se vuelve a hashear.
    // NUNCA se guarda en texto plano, ni siquiera "temporalmente".
    if (dto.password) {
      pasajero.password = await bcrypt.hash(dto.password, RONDAS_BCRYPT);
    }

    if (dto.role !== undefined) pasajero.role = dto.role;
    if (dto.isActive !== undefined) pasajero.isActive = dto.isActive;

    const guardado = await this.pasajeroRepository.save(pasajero);
    delete (guardado as Partial<Pasajero>).password;
    return guardado;
  }

  // ── DELETE ───────────────────────────────────────────────────────────
  async remove(id: string): Promise<void> {
    const pasajero = await this.findOne(id);
    await this.pasajeroRepository.remove(pasajero);
  }

  /**
   * Alternativa recomendada al borrado físico: desactivar.
   * Si un pasajero escribió vuelos, borrarlo de verdad rompería esas
   * relaciones. Desactivarlo conserva el historial.
   */
  async desactivar(id: string): Promise<Pasajero> {
    const pasajero = await this.findOne(id);
    pasajero.isActive = false;
    return this.pasajeroRepository.save(pasajero);
  }
}
