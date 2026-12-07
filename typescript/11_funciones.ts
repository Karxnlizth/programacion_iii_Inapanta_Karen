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