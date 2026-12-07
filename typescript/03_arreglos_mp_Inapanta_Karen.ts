const codigosVuelo: number[] = [101, 102, 103, 104, 105];
console.log("Arreglo de códigos de vuelo:", codigosVuelo);

const pasajeros: Array<string> = ["Juan", "María", "Pedro"];
console.log("Arreglo de pasajeros:", pasajeros);

const pistasHabilitadas: boolean[] = [true, false, true];
console.log("Arreglo de pistas habilitadas:", pistasHabilitadas);

// Accediendo a elementos del arreglo
console.log("Primer código de vuelo:", codigosVuelo[0]);
console.log("Segundo pasajero:", pasajeros[1]);
console.log("Tercer estado de pista:", pistasHabilitadas[2]);

// Modificando elementos del arreglo
codigosVuelo[2] = 203;
console.log("Arreglo de códigos de vuelo modificado:", codigosVuelo);

// Incluir elementos en el arreglo
pasajeros.push("Ana");
console.log("Arreglo de pasajeros modificado:", pasajeros);

// Eliminando elementos del arreglo
pistasHabilitadas.pop();
console.log("Arreglo de pistas habilitadas modificado:", pistasHabilitadas);

// Longitud del arreglo
console.log("Longitud del arreglo de códigos de vuelo:", codigosVuelo.length);
console.log("Longitud del arreglo de pasajeros:", pasajeros.length);
console.log("Longitud del arreglo de pistas habilitadas:", pistasHabilitadas.length);

type Vuelo = {
  id: number;
  destino: string;
  tarifa: number;
  disponible: boolean;
};

const vuelo1: Vuelo = { id: 1, destino: "Quito", tarifa: 120, disponible: true };
console.log("Vuelo 1:", vuelo1);

const vuelo2: Vuelo = { id: 2, destino: "Guayaquil", tarifa: 95, disponible: false };
console.log("Vuelo 2:", vuelo2);

const vuelo3: Vuelo = { id: 3, destino: "Cuenca", tarifa: 85, disponible: true };
console.log("Vuelo 3:", vuelo3);

const vuelos: Vuelo[] = [vuelo1, vuelo2, vuelo3];
console.log("Arreglo de vuelos:", vuelos);

const itinerario: Array<Vuelo> = [
  { id: 1, destino: "Bogotá", tarifa: 210.50, disponible: true },
  { id: 2, destino: "Lima", tarifa: 280.00, disponible: false },
  { id: 3, destino: "Panamá", tarifa: 340.75, disponible: true },
];

console.log("Itinerario de vuelos:", itinerario);

if (itinerario.length > 0) {
  console.log("Primer vuelo del itinerario:", itinerario[0]);
  console.log("Segundo vuelo del itinerario:", itinerario[1]);
  console.log("Tercer vuelo del itinerario:", itinerario[2]);
} else {
  console.log("El itinerario está vacío.");
}

// Filtrando vuelos disponibles
const vuelosDisponibles: Vuelo[] = itinerario.filter(vuelo => vuelo.disponible);
console.log("Vuelos disponibles:", vuelosDisponibles);

// Mapeando destinos de vuelos
const destinosVuelos: string[] = itinerario.map(vuelo => vuelo.destino);
console.log("Destinos de vuelos:", destinosVuelos);