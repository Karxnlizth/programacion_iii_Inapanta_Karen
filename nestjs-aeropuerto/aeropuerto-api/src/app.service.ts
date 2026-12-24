import { BadRequestException, Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Bienvenido al aeropuerto, Rubyyy!';
  }

  getHealth() {
  return{
    service: 'aeropuerto-api',
    autor : 'Ruby Guailla',
    version: '0.0.1'
  };
  }



  createRegistroPilotos():any{
    return{
      nombre:'Koyi',
      apellido:'Ruby Guailla',
      carrera:'piloto'
    }
  }

  getPasajero(id:string):any{
    return{
      id:id,
      nombre:'Koyi con ID',
      apellido:'Kabuto',
      destino:'Guayaquil'
    };
  }


  getReservas(estado:string,pagado:string):any{
    return{
      estado:estado,
      pagado:pagado
    };
  }


  crearPerfil(data:any):any{
    if (!data) throw new BadRequestException('Envía los datos en el body');
    return{
      mensaje:'Registro incluido',
      nombre:data.nombre,
      apellido:data.apellido,
      edad:data.edad,
    };
  }

  modificarPerfil(data:any, id: string):any{
    if (!data) throw new BadRequestException('Envía los datos en el body');
    return{
      mensaje:'Registro Modificado',
      id: id,
      nombre:data.nombre,
      apellido:data.apellido,
      edad:data.edad,
    };
  }

  modificarEdadPerfil(data:any, id: string):any{
    if (!data) throw new BadRequestException('Envía los datos en el body');
    return{
      mensaje:'Registro Modificado',
      id: id,
      nombre:'Samuel',
      apellido:'Jackson',
      edad:data.edad,
    };
  }

  borrarPerfil(id: string):any{
    return{
      mensaje:'Registro Eliminado Satisfactoriamente',
      id: id,
      nombre:'Samuel',
      apellido:'Jackson',
      edad:70,
    };
  }


}