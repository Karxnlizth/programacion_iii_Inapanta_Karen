// src/vehiculos/vehiculo.interface.ts
export interface Vehiculo {
  id: string;
  placa: string;
  marca: string;
  modelo: string;
  anio: number;
  color: string;
  precio: number;
  disponible: boolean;
  creadoEn: string;
}