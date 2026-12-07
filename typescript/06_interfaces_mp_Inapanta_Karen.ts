type PerfilTripulante = {
  nombre: string;
  edad: number;
  correo: string;
  activo: boolean;
};

const perfil1: PerfilTripulante = {
  nombre: "Karen",
  edad: 30,
  correo: "karen@airport.ec",
  activo: true
};
console.log("Perfil de tripulante 1:", `${perfil1.nombre}`, `${perfil1.edad}`, `${perfil1.correo}`, `${perfil1.activo}`);

interface ServicioVuelo {
  id: number;
  nombre: string;
  tarifa: number;
  disponible: boolean;
}

const servicio1: ServicioVuelo = {
  id: 1,
  nombre: "Sala VIP",
  tarifa: 500,
  disponible: true
};
console.log("Servicio 1:", `${servicio1.nombre}`, `Tarifa: $${servicio1.tarifa}`, `Disponible: ${servicio1.disponible}`);

const servicio2: ServicioVuelo = {
  id: 2,
  nombre: "Equipaje Extra",
  tarifa: 300,
  disponible: false
};
console.log("Servicio 2:", `${servicio2.nombre}`, `Tarifa: $${servicio2.tarifa}`, `Disponible: ${servicio2.disponible}`);

const servicios: Array<ServicioVuelo> = [servicio1, servicio2];
console.log("Arreglo de servicios de vuelo:", servicios);
servicios.forEach((servicio) => {
    console.log(`Servicio: ${servicio.nombre}, Tarifa: $${servicio.tarifa}, Disponible: ${servicio.disponible}`);
});