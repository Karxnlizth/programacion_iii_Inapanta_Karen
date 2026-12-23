// src/aerolineas/aerolinea.entity.ts
import {
  Column,
  CreateDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  UpdateDateColumn,
} from 'typeorm';
import { Vuelo } from '../vuelos/vuelo.entity';

@Entity('aerolineas')
export class Aerolinea {
  @PrimaryGeneratedColumn('uuid')
  id!: string;

  @Column({ unique: true, length: 80 })
  name!: string;

  /** Versión del nombre apta para URL: "LATAM Airlines" → "latam-airlines" */
  @Column({ unique: true, length: 100 })
  slug!: string;

  @Column({ type: 'text', default: '' })
  description!: string;

  @Column({ default: true })
  isActive!: boolean;

  /**
   * El lado "uno" de la relación. NO crea ninguna columna en esta tabla:
   * la clave foránea vive en `vuelos.aerolinea_id`. Esto solo permite pedir
   * las aerolíneas con sus vuelos usando relations: ['vuelos'].
   */
  @OneToMany(() => Vuelo, (vuelo) => vuelo.aerolinea)
  vuelos!: Vuelo[];

  @CreateDateColumn({ name: 'created_at' })
  createdAt!: Date;

  @UpdateDateColumn({ name: 'updated_at' })
  updatedAt!: Date;
}
