class AeronaveOperativa {
    private combustible: number;
    private capacidadMaxima: number;

    constructor(combustible: number, capacidadMaxima: number) {
        if (
            !Number.isFinite(capacidadMaxima) ||
            capacidadMaxima <= 0 ||
            !Number.isFinite(combustible) ||
            combustible < 0 ||
            combustible > capacidadMaxima
        ) {
            throw new Error('Configuración de combustible inválida');
        }
        this.capacidadMaxima = capacidadMaxima;
        this.combustible = combustible;
    }

    obtenerCombustible(): number {
        return this.combustible;
    }

    reabastecerCombustible(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error('La cantidad a reabastecer debe ser mayor a 0');
        }
        if (this.combustible + cantidad > this.capacidadMaxima) {
            throw new Error('Capacidad máxima de tanque superada');
        }
        this.combustible += cantidad;
    }

    consumirCombustible(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error('La cantidad a consumir debe ser mayor a 0');
        }
        if (cantidad > this.combustible) {
            throw new Error('Combustible insuficiente');
        }
        this.combustible -= cantidad;
    }
}

const vueloPrincipal = new AeronaveOperativa(10000, 15000);

try {
    vueloPrincipal.reabastecerCombustible(3000);
    vueloPrincipal.consumirCombustible(4000);
    console.log(vueloPrincipal.obtenerCombustible());
} catch (error) {
    if (error instanceof Error) {
        console.error('Error:', error.message);
    }
}