// src/vehiculos/vehiculos.service.ts
import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { randomUUID } from 'node:crypto';
import { CreateVehiculoDto } from './dto/create-vehiculo.dto';
import { UpdateVehiculoDto } from './dto/update-vehiculo.dto';
import { FiltroVehiculosDto } from './dto/filtro-vehiculos.dto';
import { Vehiculo } from './vehiculo.interface';

@Injectable()
export class VehiculosService {

  /**
   * Nuestra "base de datos". Al ser el servicio un singleton, este arreglo
   * sobrevive entre peticiones — y se pierde al reiniciar el servidor.
   * En la página 4 lo reemplaza un Repository<Vehiculo> de TypeORM.
   */
  private vehiculos: Vehiculo[] = [
    {
      id: randomUUID(), placa: 'PBA-1234', marca: 'Toyota', modelo: 'Corolla',
      anio: 2020, color: 'Blanco', precio: 18500, disponible: true,
      creadoEn: new Date().toISOString(),
    },
    {
      id: randomUUID(), placa: 'GSB-5678', marca: 'Chevrolet', modelo: 'Sail',
      anio: 2018, color: 'Rojo', precio: 11200, disponible: true,
      creadoEn: new Date().toISOString(),
    },
    {
      id: randomUUID(), placa: 'ABC-9012', marca: 'Kia', modelo: 'Sportage',
      anio: 2022, color: 'Gris', precio: 27900, disponible: false,
      creadoEn: new Date().toISOString(),
    },
  ];

  // ── CREATE ───────────────────────────────────────────────────────────
  create(dto: CreateVehiculoDto): Vehiculo {
    const placa = this.normalizarPlaca(dto.placa);

    // Regla de negocio: la placa es única. Esto NO lo puede validar un DTO,
    // porque depende del estado actual del sistema, no del dato recibido.
    if (this.vehiculos.some((v) => v.placa === placa)) {
      throw new ConflictException(`Ya existe un vehículo con la placa ${placa}`);
    }

    const vehiculo: Vehiculo = {
      id: randomUUID(),
      placa,
      marca: dto.marca.trim(),
      modelo: dto.modelo.trim(),
      anio: dto.anio,
      color: dto.color.trim(),
      precio: dto.precio,
      disponible: dto.disponible ?? true,
      creadoEn: new Date().toISOString(),
    };

    this.vehiculos.push(vehiculo);
    return vehiculo;
  }

  // ── READ (lista con filtros) ─────────────────────────────────────────
  findAll(filtro: FiltroVehiculosDto): { total: number; items: Vehiculo[] } {
    let resultado = [...this.vehiculos];

    if (filtro.marca) {
      const marca = filtro.marca.toLowerCase();
      resultado = resultado.filter((v) => v.marca.toLowerCase() === marca);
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
          v.marca.toLowerCase().includes(texto) ||
          v.modelo.toLowerCase().includes(texto) ||
          v.placa.toLowerCase().includes(texto),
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
  findOne(id: string): Vehiculo {
    const vehiculo = this.vehiculos.find((v) => v.id === id);
    if (!vehiculo) {
      throw new NotFoundException(`No existe un vehículo con el id ${id}`);
    }
    return vehiculo;
  }

  findByPlaca(placa: string): Vehiculo {
    const normalizada = this.normalizarPlaca(placa);
    const vehiculo = this.vehiculos.find((v) => v.placa === normalizada);
    if (!vehiculo) {
      throw new NotFoundException(`No existe un vehículo con la placa ${normalizada}`);
    }
    return vehiculo;
  }

  // ── UPDATE parcial (PATCH) ───────────────────────────────────────────
  update(id: string, dto: UpdateVehiculoDto): Vehiculo {
    const vehiculo = this.findOne(id);   // reutiliza el 404

    if (dto.placa) {
      const placa = this.normalizarPlaca(dto.placa);
      // La placa nueva no puede ser la de OTRO vehículo. El `v.id !== id`
      // permite "cambiarla" por la misma que ya tiene sin dar conflicto.
      if (this.vehiculos.some((v) => v.placa === placa && v.id !== id)) {
        throw new ConflictException(`Ya existe otro vehículo con la placa ${placa}`);
      }
      vehiculo.placa = placa;
    }

    // Solo sobrescribimos los campos que llegaron. Como PartialType marcó
    // todo opcional, los que no vinieron son undefined y los saltamos.
    if (dto.marca !== undefined)      vehiculo.marca = dto.marca.trim();
    if (dto.modelo !== undefined)     vehiculo.modelo = dto.modelo.trim();
    if (dto.anio !== undefined)       vehiculo.anio = dto.anio;
    if (dto.color !== undefined)      vehiculo.color = dto.color.trim();
    if (dto.precio !== undefined)     vehiculo.precio = dto.precio;
    if (dto.disponible !== undefined) vehiculo.disponible = dto.disponible;

    return vehiculo;
  }

  // ── REPLACE total (PUT) ──────────────────────────────────────────────
  replace(id: string, dto: CreateVehiculoDto): Vehiculo {
    const indice = this.vehiculos.findIndex((v) => v.id === id);
    if (indice === -1) {
      throw new NotFoundException(`No existe un vehículo con el id ${id}`);
    }

    const placa = this.normalizarPlaca(dto.placa);
    if (this.vehiculos.some((v) => v.placa === placa && v.id !== id)) {
      throw new ConflictException(`Ya existe otro vehículo con la placa ${placa}`);
    }

    // PUT reemplaza el recurso completo. Conservamos solo id y creadoEn,
    // que son del sistema y no del cliente.
    const reemplazo: Vehiculo = {
      id: this.vehiculos[indice].id,
      creadoEn: this.vehiculos[indice].creadoEn,
      placa,
      marca: dto.marca.trim(),
      modelo: dto.modelo.trim(),
      anio: dto.anio,
      color: dto.color.trim(),
      precio: dto.precio,
      disponible: dto.disponible ?? true,
    };

    this.vehiculos[indice] = reemplazo;
    return reemplazo;
  }

  // ── DELETE ───────────────────────────────────────────────────────────
  remove(id: string): void {
    const indice = this.vehiculos.findIndex((v) => v.id === id);
    if (indice === -1) {
      throw new NotFoundException(`No existe un vehículo con el id ${id}`);
    }
    this.vehiculos.splice(indice, 1);
  }

  // ── Resumen agregado, para practicar reduce() ────────────────────────
  resumen() {
    const total = this.vehiculos.length;
    if (total === 0) {
      return { total: 0, disponibles: 0, precioPromedio: 0, porMarca: {} };
    }

    const porMarca = this.vehiculos.reduce<Record<string, number>>((acc, v) => {
      acc[v.marca] = (acc[v.marca] ?? 0) + 1;
      return acc;
    }, {});

    const sumaPrecios = this.vehiculos.reduce((acc, v) => acc + v.precio, 0);

    return {
      total,
      disponibles: this.vehiculos.filter((v) => v.disponible).length,
      precioPromedio: Number((sumaPrecios / total).toFixed(2)),
      anioMasAntiguo: Math.min(...this.vehiculos.map((v) => v.anio)),
      anioMasNuevo: Math.max(...this.vehiculos.map((v) => v.anio)),
      porMarca,
    };
  }

  // ── Utilidad privada ─────────────────────────────────────────────────
  /** "pba1234" y "pba-1234" son la misma placa. La guardamos siempre igual. */
  private normalizarPlaca(placa: string): string {
    const limpia = placa.toUpperCase().replace(/[^A-Z0-9]/g, '');
    return `${limpia.slice(0, 3)}-${limpia.slice(3)}`;
  }
}