class Aeronave {
    nombre: string;
    combustible: number;

    constructor(nombre: string, combustible: number) {
        this.nombre = nombre;
        this.combustible = combustible;
    }

    despegar(consumo: number, reserva: number): void {
        if (consumo > this.combustible) {
            throw new Error('El consumo de vuelo no puede ser mayor que el combustible disponible');
        }
        this.combustible -= consumo + reserva;
        console.log(`${this.nombre} ha despegado. Combustible restante: ${this.combustible}`);
    }
}

const vuelo1 = new Aeronave('Flight Sky-01', 7000);
const vuelo2 = new Aeronave('Flight Sky-02', 5000);
const vuelo3 = new Aeronave('Flight Sky-03', 6000);

console.log('Nombre de la aeronave:', vuelo1.nombre);
console.log('Combustible de la aeronave:', vuelo1.combustible);

vuelo1.despegar(3000, 1000);


class UnidadApoyo {
    nombre: string;
    combustible: number;
    temperatura: number;
    tripulante?: string | null;

    constructor(
        nombre: string,
        combustible: number = 40,
        temperatura: number = 48,
        tripulante?: string
    ) {
        this.nombre = nombre;
        this.combustible = combustible;
        this.temperatura = temperatura;
        this.tripulante = tripulante ?? null;
    }

    puedeOperar(): void {
        if (this.combustible > 80 && this.temperatura < 50) {
            console.log('Preparada para operación en pista');
        }
    }

    obtenerTripulante(): string {
        return this.tripulante ?? 'Sin tripulante asignado';
    }
}

const unidad1 = new UnidadApoyo('TWR-78', 100, 50);
unidad1.puedeOperar();
console.log(unidad1.obtenerTripulante());

const unidad2 = new UnidadApoyo('TWR-79');
unidad2.puedeOperar();
console.log(unidad2.obtenerTripulante());