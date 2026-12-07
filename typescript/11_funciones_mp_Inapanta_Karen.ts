function calcularConsumo(potencia: number, tiempo: number): number {
  return potencia * tiempo;
}

const potenciaMotor: number = 150;
const tiempoVuelo: number = 2;
const consumoTotal: number = calcularConsumo(potenciaMotor, tiempoVuelo);

console.log(`El consumo de combustible/energía es: ${consumoTotal} kWh`);

function calcularPotenciaEfectiva(potenciaNominal: number, eficiencia: number, perdidas: number): number {
  return potenciaNominal * eficiencia - perdidas;
}

const potenciaNominal: number = 200;
const eficiencia: number = 0.85;
const perdidas: number = 10;

const potenciaEfectiva: number = calcularPotenciaEfectiva(potenciaNominal, eficiencia, perdidas);
console.log(`La potencia efectiva de turbina es: ${potenciaEfectiva} kW`);

function puedoDespegar(combustible: number, consumo: number, reserva: number, temperatura: number, incrementoTecnico: number): boolean {
  const combustibleDisponible: number = combustible - consumo - reserva;
  const margenRequerido: number = temperatura * incrementoTecnico;

  return combustibleDisponible >= margenRequerido;
}

const autorizado: boolean = puedoDespegar(100, 20, 10, 30, 1.5);
console.log(`¿Autorizado para despegar? ${autorizado ? 'Sí' : 'No'}`);

function calcularBalance(generacion: number, consumo: number, horas: number):
{
    balancePorHora: number;
    balanceTotal: number;
    superavit: boolean;
    observaciones: string;
} {
  const balancePorHora: number = generacion - consumo;
  const balanceTotal: number = balancePorHora * horas;
  const superavit: boolean = generacion > consumo;
  return {
    balancePorHora,
    balanceTotal,
    superavit,
    observaciones: superavit ? 'Generación excede el consumo en pista' : 'Consumo excede la generación en pista'
  };
}

const balance = calcularBalance(500, 300, 5);
console.log(balance);
console.log(`Balance por hora: ${balance.balancePorHora}`);
console.log(`Balance total: ${balance.balanceTotal}`);
console.log(`¿Generación superior al consumo? ${balance.superavit ? 'Sí' : 'No'}`);

interface EstadoVuelo {
    combustible: number;
    consumo: number;
    reserva: number;
    temperatura: number;
    incrementoTecnico: number;
}

function evaluarEstadoVuelo(estado: EstadoVuelo): string {
  const { combustible, consumo, reserva, temperatura, incrementoTecnico } = estado;
  const puedeDespegar = combustible - consumo >= reserva && temperatura <= 100 * incrementoTecnico;

  if (puedeDespegar) {
    return 'La aeronave está en condiciones operativas de despegar.';
  } else {
    return 'La aeronave no está en condiciones operativas de despegar.';
  }
}

const estadoActual: EstadoVuelo = {
  combustible: 120,
  consumo: 30,
  reserva: 20,
  temperatura: 80,
  incrementoTecnico: 1.2
};

const resultadoEvaluacion: string = evaluarEstadoVuelo(estadoActual);
console.log(resultadoEvaluacion);