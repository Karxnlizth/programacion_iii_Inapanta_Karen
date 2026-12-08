class Robot{
    nombre:string;
    energia: number;
    constructor(nombre: string, energia:number){
        this.nombre = nombre;
        this.energia = energia;
    }

    atacar(consumo: number, reserva: number): void{
        if(consumo > this.energia){
            throw new Error('El consumo no puede ser mayor qye la energia disponible')
        }
        this.energia -= consumo + reserva;
        console.log('${this.nombre} ha atacadol. Energia restante: ${this.energia}')
    }

}

const mazinger = new Robot('Mazinger Z', 7000);
const afrodita = new Robot('Afrodita A', 5000);
const greatMazinger = new Robot('Great Mazinger', 6000);

console.log('NOmbre del robot', mazinger.nombre);
console.log('Enería Robot: ', mazinger.energia);

mazinger.atacar(3000,1000)


class BestiaMecanica{
    nombre: string;
    energia : number;
    temperatura : number;
    piloto?: string | null;
    constructor(
        nombre: string,
        energia: number =40,
        temperatura: number = 48,
        piloto?:string

    ){
    this.nombre = nombre;
    this.energia = energia;
    this.temperatura = temperatura
    this.piloto= piloto ?? null
    }

    puedeAtacar(): void{
        if(this.energia > 80 && this.temperatura<50){
            console.log("Preparado para atacar")
        }
    }

    obtenerPiloto(): string{
        return this.piloto ?? "SIn piloto asignado";
    }
}

const bestia1 = new BestiaMecanica("K-78",100,50)
bestia1.puedeAtacar();
console.log(bestia1.obtenerPiloto());

const bestia2 = new BestiaMecanica("K-79")
bestia2.puedeAtacar();
console.log(bestia2.obtenerPiloto());