import { Controller, Get, Param, Post, Query, Body } from '@nestjs/common';
import { PracticaService } from './practica.service';

@Controller('practica')
export class PracticaController {
  constructor(
    private readonly practicaService: PracticaService,
  ) {}

    @Get('saludo/:nombre')
    saludo(@Param('nombre') nombre: string) {
        return this.practicaService.saludar(nombre);
    }

    @Get('suma')
    suma(
        @Query('numero1') numero1: string,
        @Query('numero2') numero2: string,
    ): any {
        return this.practicaService.sumar(numero1, numero2);
    }

    @Post('calculadora')
    calculadora(
        @Body() body: { numero1: string; numero2: string; operacion: string },
    ): any {
        return this.practicaService.calculadora(body);
    }

    @Get('tabla/:numero/:hasta')
    tablaMultiplicar(@Param('numero') numero: string,
    @Query('hasta') hasta?: string
    ): any {
        return this.practicaService.tablaMultiplicar(numero, hasta ? hasta : "10");
    }

    @Post('promedio')
    promedio(@Body() body: { numeros: number[] }): any {
        return this.practicaService.promedio(body.numeros);
    }
    
    @Get('area-triangulo/:base/:altura')
    areaTriangulo(
        @Param('base') base: string,
        @Param('altura') altura: string,
    ): any {
        return this.practicaService.areaTriangulo(base, altura);
    }
}