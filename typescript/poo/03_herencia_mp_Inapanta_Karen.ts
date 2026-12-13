class AeronaveBase {
    constructor(
        public nombre: string,
        protected combustible: number
    ) {}

    obtenerCombustible(): number {
        return this.combustible;
    }

    reabastecer(cantidad: number = 2000): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Reabastecimiento inválido");
        }
        this.combustible += cantidad;
    }

    consumir(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Consumo inválido");
        }
        if (cantidad > this.combustible) {
            throw new Error("Combustible insuficiente");
        }
        this.combustible -= cantidad;
    }
}

class VueloComercial extends AeronaveBase {
    constructor(combustible: number) {
        super("SkyJet 737", combustible);
    }

    ascensoCrucero(): number {
        const consumo = 3200;
        this.consumir(consumo);
        return 8000;
    }

    aproximacionFinal(): number {
        this.consumir(1000);
        return 4500;
    }
}

class AeronaveApoyo extends AeronaveBase {
    constructor(combustible: number) {
        super("AeroAux 02", combustible);
    }

    patrullaPista(): number {
        this.consumir(1500);
        return 8500;
    }
}

const vueloComercial = new VueloComercial(15000);
const vueloApoyo = new AeronaveApoyo(8000);

console.log(vueloComercial.ascensoCrucero());
console.log(vueloApoyo.patrullaPista());