abstract class SistemaEnergeticoVuelo {
    constructor(
        public nombre: string,
        protected capacidad: number,
        protected eficiencia: number
    ) {}

    abstract generarPotencia(horas: number): number;
    abstract calcularCostoOperacion(horas: number): number;

    mostrarInformacion(): void {
        console.log(`Sistema: ${this.nombre}`);
        console.log(`Capacidad: ${this.capacidad}`);
        console.log(`Eficiencia: ${this.eficiencia}`);
    }
}

class TurbinaAuxiliar extends SistemaEnergeticoVuelo {
    override generarPotencia(horas: number): number {
        return horas * 500;
    }

    override calcularCostoOperacion(horas: number): number {
        return horas * 100;
    }
}

class PlantaSolarPista extends SistemaEnergeticoVuelo {
    override generarPotencia(horas: number): number {
        return horas * 200;
    }

    override calcularCostoOperacion(horas: number): number {
        return horas * 500;
    }
}

const turbina = new TurbinaAuxiliar("Turbina Auxiliar Airport", 12000, 90);
const solar = new PlantaSolarPista("Planta Solar Pista", 5000, 75);

turbina.generarPotencia(50);
turbina.calcularCostoOperacion(55);
turbina.mostrarInformacion();

solar.generarPotencia(50);
solar.calcularCostoOperacion(55);
solar.mostrarInformacion();

const plantaSolarApoyo = new PlantaSolarPista("Planta Solar Apoyo", 5000, 33);
plantaSolarApoyo.generarPotencia(50);
plantaSolarApoyo.calcularCostoOperacion(55);
plantaSolarApoyo.mostrarInformacion();