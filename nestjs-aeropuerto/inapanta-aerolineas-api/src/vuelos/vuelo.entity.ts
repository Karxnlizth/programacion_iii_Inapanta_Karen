// src/vuelos/vuelo.entity.ts
import {
  Column,
  CreateDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Aerolinea } from '../aerolineas/aerolinea.entity';
import { Pasajero } from '../pasajeros/pasajero.entity';

@Entity('vuelos')
export class Vuelo {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ length: 200 })
  title!: string;

  @Column({ unique: true, length: 220 })
  slug!: string;

  /** `text` y no `varchar`: el contenido de un vuelo no tiene tope razonable. */
  @Column({ type: 'text' })
  content!: string;

  @Column({ default: false })
  published!: boolean;

  /**
   * Un vuelo SIEMPRE tiene aerolínea (nullable: false).
   * onDelete RESTRICT: PostgreSQL impedirá borrar una aerolínea con vuelos.
   */
  @ManyToOne(() => Aerolinea, (aerolinea) => aerolinea.vuelos, {
    eager: true,
    nullable: false,
    onDelete: 'RESTRICT',
  })
  @JoinColumn({ name: 'aerolinea_id' })
  aerolinea!: Aerolinea;

  /**
   * El pasajero SÍ puede faltar (nullable: true).
   * onDelete SET NULL: si se borra el pasajero, el vuelo sobrevive y
   * queda sin pasajero, en vez de desaparecer con él.
   */
  @ManyToOne(() => Pasajero, {
    eager: true,
    nullable: true,
    onDelete: 'SET NULL',
  })
  @JoinColumn({ name: 'pasajero_id' })
  pasajero!: Pasajero | null;

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}
