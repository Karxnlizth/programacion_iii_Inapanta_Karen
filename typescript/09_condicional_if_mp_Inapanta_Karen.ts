const factorViento: number = 80;
const cargaAeronave: number = 60;
const proximidadPista: number = 70;

const nivelRiesgo: number = (factorViento + cargaAeronave + proximidadPista);

let clasificacion: "Bajo" | "Medio" | "Alto" | "Crítico";

if (nivelRiesgo < 100) {
    clasificacion = "Bajo";
} else if (nivelRiesgo >= 100 && nivelRiesgo < 200) {
    clasificacion = "Medio";
} else if (nivelRiesgo >= 200 && nivelRiesgo < 300) {
    clasificacion = "Alto";
} else {
    clasificacion = "Crítico";
}

console.log("Nivel de riesgo operacional:", nivelRiesgo, "Clasificación:", clasificacion);

const combustible: number = 7000;
const consumoVuelo: number = 3000;
const reservaCombustible: number = 1000;

const estadoVuelo: string = combustible - consumoVuelo >= reservaCombustible
    ? "Vuelo seguro"
    : "Alerta de combustible";
console.log("Estado del vuelo:", estadoVuelo);

const lecturaSensorVuelo: number | null = null;
const lecturaRespaldoTorre: number = 1500;

const autonomiaEstimada: number = lecturaSensorVuelo ?? lecturaRespaldoTorre;
console.log("Autonomía estimada:", autonomiaEstimada);