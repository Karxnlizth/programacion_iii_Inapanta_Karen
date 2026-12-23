// src/aeronaves/aeronaves.service.ts
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { CreateAeronaveDto } from './dto/create-aeronave.dto';
import { UpdateAeronaveDto } from './dto/update-aeronave.dto';
import { FiltroAeronavesDto } from './dto/filtro-aeronaves.dto';
import { Aeronave } from './aeronave.interface';

@Injectable()
export class AeronavesService {

  /**
   * Nuestra "base de datos". Al ser el servicio un singleton, este arreglo
   * sobrevive entre peticiones — y se pierde al reiniciar el servidor.
   * En la página 4 lo reemplaza un Repository<Aeronave> de TypeORM.
   */
  private aeronaves: Aeronave[] = [
    {
      id: randomUUID(), matricula: 'HC-CGA', fabricante: 'Airbus', modelo: 'A320',
      anio: 2020, color: 'Blanco', precio: 98000000, disponible: true,
      creadoEn: new Date().toISOString(),
    },
    {
      id: randomUUID(), matricula: 'HC-CPJ', fabricante: 'Boeing', modelo: '737-800',
      anio: 2018, color: 'Rojo', precio: 89000000, disponible: true,
      creadoEn: new Date().toISOString(),
    },
    {
      id: randomUUID(), matricula: 'HC-CTV', fabricante: 'Embraer', modelo: 'E190',
      anio: 2022, color: 'Gris', precio: 52000000, disponible: false,
      creadoEn: new Date().toISOString(),
    },
  ];

  // ── CREATE ───────────────────────────────────────────────────────────
  create(dto: CreateAeronaveDto): Aeronave {
    const matricula = this.normalizarMatricula(dto.matricula);

    // Regla de negocio: la matrícula es única. Esto NO lo puede validar un DTO,
    // porque depende del estado actual del sistema, no del dato recibido.
    if (this.aeronaves.some((v) => v.matricula === matricula)) {
      throw new ConflictException(`Ya existe una aeronave con la matrícula ${matricula}`);
    }

    const aeronave: Aeronave = {
      id: randomUUID(),
      matricula,
      fabricante: dto.fabricante.trim(),
      modelo: dto.modelo.trim(),
      anio: dto.anio,
      color: dto.color.trim(),
      precio: dto.precio,
      disponible: dto.disponible ?? true,
      creadoEn: new Date().toISOString(),
    };

    this.aeronaves.push(aeronave);
    return aeronave;
  }

  // ── READ (lista con filtros) ─────────────────────────────────────────
  findAll(filtro: FiltroAeronavesDto): { total: number; items: Aeronave[] } {
    let resultado = [...this.aeronaves];

    if (filtro.fabricante) {
      const fabricante = filtro.fabricante.toLowerCase();
      resultado = resultado.filter((v) => v.fabricante.toLowerCase() === fabricante);
    }

    if (filtro.anioMin !== undefined) {
      resultado = resultado.filter((v) => v.anio >= filtro.anioMin!);
    }

    if (filtro.anioMax !== undefined) {
      resultado = resultado.filter((v) => v.anio <= filtro.anioMax!);
    }

    if (filtro.disponible !== undefined) {
      resultado = resultado.filter((v) => v.disponible === filtro.disponible);
    }

    if (filtro.buscar) {
      const texto = filtro.buscar.toLowerCase();
      resultado = resultado.filter(
        (v) =>
          v.fabricante.toLowerCase().includes(texto) ||
          v.modelo.toLowerCase().includes(texto) ||
          v.matricula.toLowerCase().includes(texto),
      );
    }

    if (filtro.ordenarPor) {
      const campo = filtro.ordenarPor;
      const direccion = filtro.orden === 'DESC' ? -1 : 1;
      resultado.sort((a, b) => {
        const x = a[campo];
        const y = b[campo];
        if (typeof x === 'number' && typeof y === 'number') return (x - y) * direccion;
        return String(x).localeCompare(String(y)) * direccion;
      });
    }

    return { total: resultado.length, items: resultado };
  }

  // ── READ (uno) ───────────────────────────────────────────────────────
  findOne(id: string): Aeronave {
    const aeronave = this.aeronaves.find((v) => v.id === id);
    if (!aeronave) {
      throw new NotFoundException(`No existe una aeronave con el id ${id}`);
    }
    return aeronave;
  }

  findByMatricula(matricula: string): Aeronave {
    const normalizada = this.normalizarMatricula(matricula);
    const aeronave = this.aeronaves.find((v) => v.matricula === normalizada);
    if (!aeronave) {
      throw new NotFoundException(`No existe una aeronave con la matrícula ${normalizada}`);
    }
    return aeronave;
  }

  // ── UPDATE parcial (PATCH) ───────────────────────────────────────────
  update(id: string, dto: UpdateAeronaveDto): Aeronave {
    const aeronave = this.findOne(id);   // reutiliza el 404

    if (dto.matricula) {
      const matricula = this.normalizarMatricula(dto.matricula);
      // La matrícula nueva no puede ser la de OTRA aeronave. El `v.id !== id`
      // permite "cambiarla" por la misma que ya tiene sin dar conflicto.
      if (this.aeronaves.some((v) => v.matricula === matricula && v.id !== id)) {
        throw new ConflictException(`Ya existe otra aeronave con la matrícula ${matricula}`);
      }
      aeronave.matricula = matricula;
    }

    // Solo sobrescribimos los campos que llegaron. Como PartialType marcó
    // todo opcional, los que no vinieron son undefined y los saltamos.
    if (dto.fabricante !== undefined)      aeronave.fabricante = dto.fabricante.trim();
    if (dto.modelo !== undefined)     aeronave.modelo = dto.modelo.trim();
    if (dto.anio !== undefined)       aeronave.anio = dto.anio;
    if (dto.color !== undefined)      aeronave.color = dto.color.trim();
    if (dto.precio !== undefined)     aeronave.precio = dto.precio;
    if (dto.disponible !== undefined) aeronave.disponible = dto.disponible;

    return aeronave;
  }

  // ── REPLACE total (PUT) ──────────────────────────────────────────────
  replace(id: string, dto: CreateAeronaveDto): Aeronave {
    const indice = this.aeronaves.findIndex((v) => v.id === id);
    if (indice === -1) {
      throw new NotFoundException(`No existe una aeronave con el id ${id}`);
    }

    const matricula = this.normalizarMatricula(dto.matricula);
    if (this.aeronaves.some((v) => v.matricula === matricula && v.id !== id)) {
      throw new ConflictException(`Ya existe otra aeronave con la matrícula ${matricula}`);
    }

    // PUT reemplaza el recurso completo. Conservamos solo id y creadoEn,
    // que son del sistema y no del cliente.
    const reemplazo: Aeronave = {
      id: this.aeronaves[indice].id,
      creadoEn: this.aeronaves[indice].creadoEn,
      matricula,
      fabricante: dto.fabricante.trim(),
      modelo: dto.modelo.trim(),
      anio: dto.anio,
      color: dto.color.trim(),
      precio: dto.precio,
      disponible: dto.disponible ?? true,
    };

    this.aeronaves[indice] = reemplazo;
    return reemplazo;
  }

  // ── DELETE ───────────────────────────────────────────────────────────
  remove(id: string): void {
    const indice = this.aeronaves.findIndex((v) => v.id === id);
    if (indice === -1) {
      throw new NotFoundException(`No existe una aeronave con el id ${id}`);
    }
    this.aeronaves.splice(indice, 1);
  }

  // ── Resumen agregado, para practicar reduce() ────────────────────────
  resumen() {
    const total = this.aeronaves.length;
    if (total === 0) {
      return { total: 0, disponibles: 0, precioPromedio: 0, porFabricante: {} };
    }

    const porFabricante = this.aeronaves.reduce<Record<string, number>>((acc, v) => {
      acc[v.fabricante] = (acc[v.fabricante] ?? 0) + 1;
      return acc;
    }, {});

    const sumaPrecios = this.aeronaves.reduce((acc, v) => acc + v.precio, 0);

    return {
      total,
      disponibles: this.aeronaves.filter((v) => v.disponible).length,
      precioPromedio: Number((sumaPrecios / total).toFixed(2)),
      anioMasAntiguo: Math.min(...this.aeronaves.map((v) => v.anio)),
      anioMasNuevo: Math.max(...this.aeronaves.map((v) => v.anio)),
      porFabricante,
    };
  }

  // ── Utilidad privada ─────────────────────────────────────────────────
  /** "hccga" y "hc-cga" son la misma matricula. La guardamos siempre igual. */
  private normalizarMatricula(matricula: string): string {
    const limpia = matricula.toUpperCase().replace(/[^A-Z0-9]/g, '');
    return `${limpia.slice(0, 2)}-${limpia.slice(2)}`;
  }
}