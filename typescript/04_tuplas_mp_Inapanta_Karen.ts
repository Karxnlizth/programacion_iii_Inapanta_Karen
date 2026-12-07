type CoordenadaRadar = [number, number];
const posicionAeronave: CoordenadaRadar = [10, 20];
console.log(`Posición de aeronave: (${posicionAeronave[0]}, ${posicionAeronave[1]})`);

const otraCoordenadaRadar: CoordenadaRadar = [30, 40];
console.log(`Otra posición en radar: (${otraCoordenadaRadar[0]}, ${otraCoordenadaRadar[1]})`);

// Accediendo a elementos de la tupla
console.log("Latitud:", posicionAeronave[0]);
console.log("Longitud:", posicionAeronave[1]);

// Modificando elementos de la tupla
posicionAeronave[0] = 15;
posicionAeronave[1] = 25;
console.log("Posición de aeronave modificada:", posicionAeronave);

// Longitud de la tupla
console.log("Longitud de la tupla:", posicionAeronave.length);

type SenalBaliza = [number, number, number];
const senalPista: SenalBaliza = [255, 0, 0];
console.log("Señal de baliza RGB:", senalPista);

// Accediendo a elementos de la tupla
console.log("Canal rojo:", senalPista[0]);
console.log("Canal verde:", senalPista[1]);
console.log("Canal azul:", senalPista[2]);

const datoVuelo: [string, number] = ["Altitud", 30000];
console.log("Tupla datoVuelo:", datoVuelo);

// Accediendo a elementos de la tupla
console.log("Parámetro:", datoVuelo[0]);
console.log("Valor:", datoVuelo[1]);

// Modificando elementos de la tupla
datoVuelo[0] = "Velocidad";
datoVuelo[1] = 850;
console.log("Tupla datoVuelo modificada:", datoVuelo);

const distanciaKm: number = 10;
const tiempoHoras: number = 20;
const calculoVelocidad: [number, string] = tiempoHoras === 0
    ? [0, "Error: Tiempo en cero en torre de control"]
    : [distanciaKm / tiempoHoras, "Éxitoso"];
const [velocidadPromedio, estadoCalculo] = calculoVelocidad;
if (estadoCalculo === "Éxitoso") {
    console.log("Velocidad promedio de vuelo:", velocidadPromedio);
}
console.log("Velocidad promedio de vuelo:", velocidadPromedio, "Estado:", estadoCalculo);