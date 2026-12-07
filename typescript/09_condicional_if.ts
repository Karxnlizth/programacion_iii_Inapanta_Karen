const potenciaOfensiva: number = 80;
const resistenciaBlindaje: number = 60;
const proximidad:number = 70;

const nivelAmenaza: number = (potenciaOfensiva + resistenciaBlindaje + proximidad);

let clasificacion: "Bajo" | "Medio" | "Alto"| "Crítico";

if (nivelAmenaza < 100){
    clasificacion = "Bajo";
}else if (nivelAmenaza >= 100 && nivelAmenaza < 200){
    clasificacion = "Medio";
}else if (nivelAmenaza >= 200 && nivelAmenaza < 300){
    clasificacion = "Alto";
}else{
    clasificacion = "Crítico";
}

console.log("Nivel de amenaza:", nivelAmenaza, "Clasificación:", clasificacion);

const energia: number = 7000;
const consumoVuelo: number = 3000;
const reservaEnergia: number = 1000;

const estadoVuelo: string = energia - consumoVuelo >= reservaEnergia
    ? "Vuelo seguro" 
    : "Alerta de energia";
console.log("Estado del vuelo:", estadoVuelo);


const produccionSensor: number | null = null;
const produccionEmergencia: number = 1500;

const produccionEstimada: number = produccionSensor ?? produccionEmergencia;
console.log("Producción estimada:", produccionEstimada);