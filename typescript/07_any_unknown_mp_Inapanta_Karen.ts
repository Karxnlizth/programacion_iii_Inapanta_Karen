let lecturaTelemetria: any = "8500";
lecturaTelemetria = 8500;
lecturaTelemetria = true;
lecturaTelemetria = null;

let lecturaCombustible: any = "8500";
lecturaCombustible = 8500;
let reservaCombustible: number = 1500;
const combustibleTotal: number = reservaCombustible + lecturaCombustible;
console.log("Combustible total en aeronave:", combustibleTotal); // Combustible total en aeronave: 10000

const lecturaAltitud: unknown = "8500";
if (typeof lecturaAltitud === "string") {
    const combustibleTotal3 = parseInt(lecturaAltitud) + reservaCombustible;
    console.log("Combustible calculado con lectura de altitud:", combustibleTotal3);
} else {
    console.log("La lectura del sensor de vuelo no es un string válido");
}

function emergenciaCabina(mensaje: string): never {
    throw new Error(mensaje);
}

const temperaturaTurbina: number = 1200;
const limiteCriticoTurbina: number = 1000;
if (temperaturaTurbina > limiteCriticoTurbina) {
    emergenciaCabina("Alerta en turbina - Airport: Excelencia en cada vuelo");
}

console.log("El sistema de vuelo funciona correctamente");