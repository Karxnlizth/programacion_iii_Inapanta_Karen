console.log("Enumeraciones en TypeScript");
enum Color {
    Rojo = "Rojo",
    Verde = "Verde Claro",
    Azul = "Azul"
}

const colorFavorito: Color = Color.Verde;
console.log(`Color favorito: ${colorFavorito}`);

enum Estado {
    Activo = 1,
    Inactivo,
    Pendiente
}

const estadoActual: Estado = Estado.Activo;
console.log(`Estado actual: ${estadoActual}`);

console.log("Uniones en TypeScript:");
type ID = number | string;

const id1: ID = 123;
console.log(`ID 1: ${id1}`);

const id2: ID = "abc123";
console.log(`ID 2: ${id2}`);

type ResultadoOperacion = "Exitoso" | "Error";

const resultado1: ResultadoOperacion = "Exitoso";
console.log(`Resultado 1: ${resultado1}`);

console.log("Uniones de literal types en TypeScript:");
type Direccion = "Norte" | "Sur" | "Este" | "Oeste";

const direccion1: Direccion = "Norte";
console.log(`Dirección 1: ${direccion1}`);

const direccion2: Direccion = "Este";
console.log(`Dirección 2: ${direccion2}`);