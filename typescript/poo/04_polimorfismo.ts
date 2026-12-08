class RobotGuerrero {
    constructor(
        public nombre: string,
        protected energia: number
    ) {}

    obtenerEnergia(): number {
        return this.energia;
    }

    recargar(cantidad: number = 2000): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Recarga inválida");
        }
        this.energia += cantidad;
    }

    consumir(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error("Consumo inválido");
        }
        if (cantidad > this.energia) {
            throw new Error("Energía insuficiente");
        }
        this.energia -= cantidad;
    }

    atacar(): number{
        this.consumir(500)
        return 1000
    }
}

class MazingerZ extends RobotGuerrero {
    constructor(energia: number) {
        super("MazingerZ", energia);
    }
    rayoFotonico(): number {
        this.consumir(1000);
        return 4500;
    }
    override atacar(): number {
        this.consumir(4000);
        return 7000
    }
}

class AfroditaA extends RobotGuerrero {
    constructor(energia: number) {
        super("Afrodita A", energia);
    }

    lanzarMisiles(): number {
        this.consumir(1500);
        return 8500;
    }
     override atacar(): number {
        this.consumir(3000);
        return 5000
    }
}

const mazinger = new MazingerZ (15000);
const afrodita = new AfroditaA (8000);
console.log(mazinger.atacar())
console.log(afrodita.atacar())