console.log("Enumeraciones en TypeScript - Airport");
enum LuzPista {
    Rojo = "Rojo",
    Verde = "Verde Claro",
    Azul = "Azul"
}

const luzPistaActual: LuzPista = LuzPista.Verde;
console.log(`Luz de pista actual: ${luzPistaActual}`);

enum EstadoVuelo {
    Embarcando = 1,
    EnVuelo,
    Retrasado
}

const estadoVueloActual: EstadoVuelo = EstadoVuelo.Embarcando;
console.log(`Estado de vuelo actual: ${estadoVueloActual}`);

console.log("Uniones en TypeScript:");
type CodigoVuelo = number | string;

const codigo1: CodigoVuelo = 123;
console.log(`Código de vuelo 1: ${codigo1}`);

const codigo2: CodigoVuelo = "UIO123";
console.log(`Código de vuelo 2: ${codigo2}`);

type ResultadoDespegue = "Exitoso" | "Error";

const resultadoDespegue1: ResultadoDespegue = "Exitoso";
console.log(`Resultado de despegue 1: ${resultadoDespegue1}`);

console.log("Uniones de literal types en TypeScript:");
type RumboAeronave = "Norte" | "Sur" | "Este" | "Oeste";

const rumbo1: RumboAeronave = "Norte";
console.log(`Rumbo 1: ${rumbo1}`);

const rumbo2: RumboAeronave = "Este";
console.log(`Rumbo 2: ${rumbo2}`);