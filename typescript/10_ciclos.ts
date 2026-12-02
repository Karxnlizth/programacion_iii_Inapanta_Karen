const lecturaRadar: number[] = [450,-1.788,0,1200,1500,2000,-50,650];

let objetivosValidos: number=0;
let objetivosEnalcance: number=0;
let lecturasInvalidas: number=0;

for (const distancia of lecturaRadar) {
    if (distancia <= 0) {
        lecturasInvalidas++;
        console.log("Lectura inválida:", distancia);
    }else if (distancia <= 1000) {
        objetivosEnalcance++;
        console.log("Objetivo en alcance:", distancia);
    }else{
        objetivosValidos++;
        console.log("Objetivo válido:", distancia);
    }
}

console.log("Total de objetivos válidos:", objetivosValidos);
console.log("Total de objetivos en alcance:", objetivosEnalcance);
console.log("Total de lecturas inválidas:", lecturasInvalidas);