class MaquinaGuerra {
    private energia: number;
    private capacidadMaxima: number;

    constructor(energia: number, capacidadMaxima: number) {
        if (
            !Number.isFinite(capacidadMaxima) ||
            capacidadMaxima <= 0 ||
            !Number.isFinite(energia) ||
            energia < 0 ||
            energia > capacidadMaxima
        ) {
            throw new Error('Configuración energética inválida');
        }
        this.capacidadMaxima = capacidadMaxima;
        this.energia = energia;
    }

    obtenerEnergia(): number {
        return this.energia;
    }

    recargarEnergia(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error('La cantidad a recargar debe ser mayor a 0');
        }
        if (this.energia + cantidad > this.capacidadMaxima) {
            throw new Error('Capacidad máxima superada');
        }
        this.energia += cantidad;
    }

    consumirEnergia(cantidad: number): void {
        if (!Number.isFinite(cantidad) || cantidad <= 0) {
            throw new Error('La cantidad a consumir debe ser mayor a 0');
        }
        if (cantidad > this.energia) {
            throw new Error('Energía insuficiente');
        }
        this.energia -= cantidad;
    }
}

const mazinger = new MaquinaGuerra(10000, 15000);

try {
    mazinger.recargarEnergia(3000);
    mazinger.consumirEnergia(4000); 
    console.log(mazinger.obtenerEnergia()); 
} catch (error) {
    if (error instanceof Error) {
        console.error('Error:', error.message);
    }
}