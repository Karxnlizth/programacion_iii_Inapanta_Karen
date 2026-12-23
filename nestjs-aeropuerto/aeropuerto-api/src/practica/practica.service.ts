import { Injectable, BadRequestException } from '@nestjs/common';

@Injectable()
export class PracticaService {
  private aNumero(valor: unknown, campo: string): number {
    const numero = Number(valor);
    if (valor === undefined || valor === null || (typeof valor === 'string' && valor.trim() === '') || !Number.isFinite(numero)) {
      throw new BadRequestException(`"${campo}" debe ser un número`);
    }
    return numero;
  }

  saludar(nombre: string): any {
    return {
      mensaje: 'Consulta Exitosa',
      saludo: 'Hola estimado pasajero, ' + nombre,
    };
  }

  sumar(numero1: string, numero2: string): any {
    return {
      mensaje: 'Suma Exitosa',
      resultado: this.aNumero(numero1, 'numero1') + this.aNumero(numero2, 'numero2'),
    };
  }

  calculadora(body: any): any {
    const numero1Number = this.aNumero(body?.numero1, 'numero1');
    const numero2Number = this.aNumero(body?.numero2, 'numero2');
    let resultado: number | null = null;
    if (body.operacion == 'suma') {
      resultado = numero1Number + numero2Number;
    } else if (body.operacion == 'resta') {
      resultado = numero1Number - numero2Number;
    } else if (body.operacion == 'multiplicacion') {
      resultado = numero1Number * numero2Number;
    } else if (body.operacion == 'division') {
      if (numero2Number != 0) {
        resultado = numero1Number / numero2Number;
      }
    }
    return {
      mensaje: 'Operacion Exitosa',
      resultado: resultado ?? 'Operacion Invalida',
    };
  }

  tablaMultiplicar(numero: string, hasta: string):
    Array<{ expresion: string; resultado: number }>
  {
    const numeroNumber = this.aNumero(numero, 'numero');
    const hastaNumber = this.aNumero(hasta, 'hasta');
    if (hastaNumber < 1 || hastaNumber > 1000) {
      throw new BadRequestException('El límite debe estar entre 1 y 1000');
    }
    const filas: Array<{ expresion: string; resultado: number }> = [];
    for (let i = 1; i <= hastaNumber; i++) {
      filas.push(
        {
          expresion: `${numeroNumber}x${i}`,
          resultado: numeroNumber * i,
        },
      );
    }
    return filas;
  }

  promedio(numeros: number[]): any {
    if (!Array.isArray(numeros) || numeros.length === 0 || numeros.some((n) => !Number.isFinite(n))) {
      throw new BadRequestException('Envía un arreglo "numeros" con al menos un número');
    }
    let suma: number = 0;
    for (let i = 0; i<numeros.length; i++) {
      suma += numeros[i];
    }
    return {
      mensaje: 'Operacion Exitosa',
      promedioCalculado: suma / numeros.length,
    };
  }

  areaTriangulo(base: string, altura: string): any {
    const baseNumber = this.aNumero(base, 'base');
    const alturaNumber = this.aNumero(altura, 'altura');
    let area: number = (baseNumber * alturaNumber) / 2;
    return {
      mensaje: 'Operacion Exitosa',
      base: baseNumber,
      altura: alturaNumber,
      area: area,
    };
  }

  promedioNota(estudiante: any): any {
    if (
      typeof estudiante?.nota1 != 'number' ||
      typeof estudiante.nota2 != 'number' ||
      typeof estudiante.nota3 != 'number'
    ) {
      return {
        mensaje: 'Error en campo de notas ',
      };
    }

    return {
      mensaje: 'Operación exitosa',
      nombre: estudiante.nombre,
      apellido: estudiante.apellido,
      edad: estudiante.edad,
      nota1: estudiante.nota1,
      nota2: estudiante.nota2,
      nota3: estudiante.nota3,
      promedio: (estudiante.nota1 + estudiante.nota2 + estudiante.nota3) / 3,
      calificacion:
        (estudiante.nota1 + estudiante.nota2 + estudiante.nota3) / 3 >= 8
    };
  }

  promedioNotaSeparado(estudiante: any): any {
    if (
      typeof estudiante?.nota1 != 'number' ||
      typeof estudiante.nota2 != 'number' ||
      typeof estudiante.nota3 != 'number'
    ) {
      return {
        mensaje: 'Error en campo de notas ',
      };
    }

    let promedio: number =
      (estudiante.nota1 + estudiante.nota2 + estudiante.nota3) / 3;
    let paso: string = promedio >= 8 ? 'Pasó' : 'Aplazó';
    return {
      mensaje: 'Operación exitosa',
      nombre: estudiante.nombre,
      apellido: estudiante.apellido,
      edad: estudiante.edad,
      nota1: estudiante.nota1,
      nota2: estudiante.nota2,
      nota3: estudiante.nota3,
      promedio: promedio,
      calificacion: paso,
    };
  }

  estadisticas(numeros: number[]) {
    if (!Array.isArray(numeros) || numeros.length === 0) {
      throw new BadRequestException('Envía un arreglo "numeros" con al menos un valor');
    }
    if (numeros.some((n) => typeof n !== 'number' || Number.isNaN(n))) {
      throw new BadRequestException('Todos los elementos deben ser números');
    }

    const ordenados = [...numeros].sort((x, y) => x - y);
    const suma = numeros.reduce((acc, n) => acc + n, 0);
    const mitad = Math.floor(ordenados.length / 2);

    return {
      cantidad: numeros.length,
      suma,
      promedio: Number((suma / numeros.length).toFixed(2)),
      minimo: ordenados[0],
      maximo: ordenados[ordenados.length - 1],
      mediana: ordenados.length % 2 !== 0
        ? ordenados[mitad]
        : Number(((ordenados[mitad - 1] + ordenados[mitad]) / 2).toFixed(2)),
    };
  }

  // ── 6. FizzBuzz: lógica clásica, salida como arreglo ─────────────────
  fizzBuzz(hasta: number): string[] {
    if (hasta < 1 || hasta > 1000) {
      throw new BadRequestException('El límite debe estar entre 1 y 1000');
    }

    const salida: string[] = [];
    for (let i = 1; i <= hasta; i++) {
      if (i % 15 === 0)      salida.push('FizzBuzz');
      else if (i % 3 === 0)  salida.push('Fizz');
      else if (i % 5 === 0)  salida.push('Buzz');
      else                   salida.push(String(i));
    }
    return salida;
  }

  // ── 7. Palíndromo: normalización de texto ────────────────────────────
  esPalindromo(texto: string): { original: string; normalizado: string; esPalindromo: boolean } {
    if (typeof texto !== 'string') {
      throw new BadRequestException('"texto" debe ser una cadena');
    }
    const normalizado = texto
      .toLowerCase()
      .normalize('NFD')               // separa la letra de su tilde
      .replace(/[\u0300-\u036f]/g, '') // elimina las tildes
      .replace(/[^a-z0-9]/g, '');      // elimina espacios y signos

    const invertido = Array.from(normalizado).reverse().join('');

    return { original: texto, normalizado, esPalindromo: normalizado === invertido };
  }
}