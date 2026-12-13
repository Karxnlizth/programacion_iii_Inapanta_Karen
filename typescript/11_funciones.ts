function calcularConsumo(potencia: number, timepo: number): number {
  return potencia * timepo;
}

const potenciaMotor: number = 150;
const tiempoVuelo: number = 2;
const consumoTotal: number = calcularConsumo(potenciaMotor, tiempoVuelo);

console.log(`El consumo es: ${consumoTotal} kWh`);

function calcularPotenciaEfectiva(potenciaNominal: number, eficiencia: number, perdidas: number): number {
  return potenciaNominal * eficiencia - perdidas;
}

const potencianominal: number = 200;
const eficiencia: number = 0.85;
const perdidas: number = 10;

const potenciaEfectiva: number = calcularPotenciaEfectiva(potencianominal, eficiencia, perdidas);
console.log(`La potencia efectiva es: ${potenciaEfectiva} kW`);

function puedoAtacar(energia: number , consumo: number, reserva: number, temperatura: number, incrementoTecnico: number): boolean {
  const energiaDisponible: number = energia - consumo - reserva;
  const energiaRequerida: number = temperatura * incrementoTecnico;

  return energiaDisponible >= energiaRequerida;
}

const autorizado: boolean = puedoAtacar(100, 20, 10, 30, 1.5);
console.log(`¿Puedo atacar? ${autorizado ? 'Sí' : 'No'}`);

function calcularBalance(produccion:number, consumo:number, horas: number):
{
    balancePorHora: number;
    balanceTotal: number;
    superavit: boolean;
    observaciones : string;
} {
  const balancePorHora: number = produccion - consumo;
  const balanceTotal: number = balancePorHora * horas;
  const superavit : boolean = produccion > consumo;
  return { balancePorHora, balanceTotal, superavit, observaciones: superavit ? 'Produccion excede el consumo' : 'consumo excede la produccion' };
}

const balance = calcularBalance(500, 300, 5);
console.log(balance);
console.log(`Balance por hora: ${balance.balancePorHora}`);
console.log(`Balance total: ${balance.balanceTotal}`);
console.log(`¿Producción superior al consumo? ${balance.superavit ? 'Sí' : 'No'}`);

interface estadoVuelo {
    energia: number,
    consumo: number,
    reserva: number,
    temperatura: number,
    incrementoTecnico: number
}

function evaluarEstadoVuelo(estado: estadoVuelo): string {
  const { energia, consumo, reserva, temperatura, incrementoTecnico } = estado;
  const puedeAtacar = energia - consumo  >= reserva && temperatura <= 100 * incrementoTecnico;

  if ( puedeAtacar) {
    return 'El avión está en condiciones de atacar.';
  } else {
    return 'El avión no está en condiciones de atacar.';
  }
}

const estadoActual: estadoVuelo = {
  energia: 120,
  consumo: 30,
  reserva: 20,
  temperatura: 80,
  incrementoTecnico: 1.2
};

const resultadoEvaluacion: string = evaluarEstadoVuelo(estadoActual);
console.log(resultadoEvaluacion);

const mensajeEstado = evaluarEstadoVuelo(estadoActual);
console.log(mensajeEstado);


let energiaMazinger: number = 7000; // en kWh
let energiaInstituto: number = 5000; // en kWh
const capacidadMaxima: number = 10000; // en kWh
const reservaInstituto: number = 1000; // en kWh

function recargarMazinger(cantidadSolicitada: number): void {
    if(!Number.isInteger(cantidadSolicitada) || cantidadSolicitada <= 0) {
        console.log("Cantidad solicitada inválida. Debe ser un número entero positivo.");
        return;
    }else{
        const espacioDisponible: number = capacidadMaxima - energiaMazinger;
        if (cantidadSolicitada > espacioDisponible) {
            console.log(`No se puede recargar. Solo hay espacio para ${espacioDisponible} kWh.`);
            return;
        } else if (energiaInstituto - cantidadSolicitada < reservaInstituto) {
            console.log(`No se puede recargar. El Instituto necesita mantener una reserva de ${reservaInstituto} kWh.`);
            return;
        } else {
            energiaMazinger += cantidadSolicitada;
            energiaInstituto -= cantidadSolicitada;
            console.log(`Recarga exitosa. Energía de Mazinger: ${energiaMazinger} kWh, Energía del Instituto: ${energiaInstituto} kWh.`);
        }
    }
    console.log(`Energía de Mazinger: ${energiaMazinger} kWh`);
}

recargarMazinger(2000); // Intento de recarga válido
recargarMazinger(4000); // Intento de recarga que excede la capacidad

console.table({ energiaMazinger, energiaInstituto });

function calcularPotencia(potenciaBase: number, eficiencia: number, aplificador?: number): number {
  let potenciaFinal: number = potenciaBase * eficiencia;
  if (aplificador) {
    potenciaFinal *= aplificador;
  }
    return potenciaFinal;
}
  const potenciaBase: number = 200;
  const eficiencia1: number = 0.85;
  const potenciaConAmplificador: number = calcularPotencia(potenciaBase, eficiencia1, 1.2);
  console.log(`Potencia con amplificador: ${potenciaConAmplificador} kw`);
  const potenciaSinAmplificador: number = calcularPotencia(potenciaBase, eficiencia1);
  console.log(`Potencia sin amplificador: ${potenciaSinAmplificador} kW`);

function calcularDistanciaVuelo(
  energia: number, velocidad: number,
  consumoMinuto: number = 200, reserva: number = 2500): number {
  const energiaUtilizable: number = Math.max(0, energia - reserva);
  const minutoVuelo: number = energiaUtilizable / consumoMinuto;
  const horasVuelo: number = minutoVuelo / 60;
  return velocidad * horasVuelo;
}

const energiaDisponible: number = 7000;
const velocidadVuelo: number = 300; // en km/h
const distanciaMaxima: number = calcularDistanciaVuelo(energiaDisponible, velocidadVuelo);
console.log(`Distancia máxima de vuelo: ${distanciaMaxima.toFixed(2)} km`);
const distanciaMaximaConParametros: number = calcularDistanciaVuelo(energiaDisponible, velocidadVuelo, 250, 2000);
console.log(`Distancia máxima de vuelo con parámetros personalizados: ${distanciaMaximaConParametros.toFixed(2)} km`);

