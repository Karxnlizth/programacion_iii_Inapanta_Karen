let lecturaSensor: any = "8500";
lecturaSensor = 8500;
lecturaSensor = true;
lecturaSensor = null;
let lecturaSensor2: any = "8500";
lecturaSensor2 = 8500;
let recargaEnergia: number = 1500;
const energiatotal: number = recargaEnergia + lecturaSensor2;
console.log("Energía total:", energiatotal); //Energía total: 10000
const lecturaSensor3: unknown = "8500";
if (typeof lecturaSensor3 === "string"){
    const energiaTotal3 = parseInt(lecturaSensor3) + recargaEnergia;
    console
}else{
    console.log("La lectura del sensor no es un string valido")
}

function emergenciaReactor(mensaje: string): never {
    throw new Error(mensaje);
}

const temperatura: number = 1200;
const limiteCritico: number = 1000;
if (temperatura > limiteCritico){
    emergenciaReactor("Alerta")
}

console.log("El sistema funciona correctamente")