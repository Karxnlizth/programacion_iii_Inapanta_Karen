console.log("Tipos de datos en TypeScript Nativos - Airport");
const numeroVuelo: number = 42;
console.log(`Número de vuelo: ${numeroVuelo}`);

const textoBienvenida: string = "¡Bienvenido a Airport: Excelencia en cada vuelo!";
console.log(`Mensaje de cabina: ${textoBienvenida}`);

const vueloActivo: boolean = true;
console.log(`Vuelo activo: ${vueloActivo}`);

const puertasEmbarque: number[] = [1, 2, 3, 4, 5];
console.log(`Puertas de embarque: ${puertasEmbarque}`);

const nombrePasajero: string = "Karen";
const edadPasajero: number = 19;
const vuelosRealizados: number = 5;
console.log(`Pasajero: ${nombrePasajero}, Edad: ${edadPasajero}, Vuelos realizados: ${vuelosRealizados}`);
console.log("Vuelos realizados: " + vuelosRealizados);

// Expresiones dentro de ${}
console.log(`Suma de edad y vuelos realizados: ${edadPasajero + vuelosRealizados}`);