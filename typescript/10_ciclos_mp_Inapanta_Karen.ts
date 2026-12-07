const lecturaRadarAereo: number[] = [450, -1.788, 0, 1200, 1500, 2000, -50, 650];

let aeronavesEnRuta: number = 0;
let aeronavesEnAproximacion: number = 0;
let lecturasInvalidas: number = 0;

for (const distancia of lecturaRadarAereo) {
    if (distancia <= 0) {
        lecturasInvalidas++;
        console.log("Lectura inválida en radar:", distancia);
    } else if (distancia <= 1000) {
        aeronavesEnAproximacion++;
        console.log("Aeronave en zona de aproximación:", distancia);
    } else {
        aeronavesEnRuta++;
        console.log("Aeronave en ruta detectada:", distancia);
    }
}

console.log("Total de aeronaves en ruta:", aeronavesEnRuta);
console.log("Total de aeronaves en aproximación:", aeronavesEnAproximacion);
console.log("Total de lecturas inválidas:", lecturasInvalidas);