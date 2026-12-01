type Coordenada = [number, number];
const punto: Coordenada = [10, 20];
console.log(`Punto: (${punto[0]}, ${punto[1]})`);

const otraCoordenada: Coordenada = [30, 40];
console.log(`Otra Coordenada: (${otraCoordenada[0]}, ${otraCoordenada[1]})`);

// Accediendo a elementos de la tupla
console.log("X:", punto[0]);
console.log("Y:", punto[1]);

// Modificando elementos de la tupla
punto[0] = 15;
punto[1] = 25;
console.log("Punto modificado:", punto);

// Longitud de la tupla
console.log("Longitud de la tupla:", punto.length);

type RGB = [number, number, number];
const color: RGB = [255, 0, 0];
console.log("Color RGB:", color);

// Accediendo a elementos de la tupla
console.log("Rojo:", color[0]);
console.log("Verde:", color[1]);
console.log("Azul:", color[2]);

const a: [string, number] = ["Edad", 30];
console.log("Tupla a:", a);

// Accediendo a elementos de la tupla
console.log("Etiqueta:", a[0]);
console.log("Valor:", a[1]);

// Modificando elementos de la tupla
a[0] = "Altura";
a[1] = 180;
console.log("Tupla a modificada:", a);

const numeroA: number= 10;
const numeroB: number= 20;
const divisionResultado: [number, string] = numeroB===0 
        ? [0, "Error: División por cero"] 
        : [numeroA/numeroB, "Éxitoso"];
const [resultado, estado]= divisionResultado;
if (estado === "Éxitoso") {
    console.log("Resultado de la división:", resultado);
}
console.log("Resultado de la división:", resultado, "Estado:", estado);