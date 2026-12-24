import { Injectable } from '@nestjs/common';
import { applyDefaultLimits } from '@nestjs/platform-express/multer/multer/multer.utils.js';
import { version } from 'os';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello Rubyyy!';
  }

  getHealth() {
  return{
    service: 'resistance-api',
    autor : 'Ruby Guailla',
    version: '0.0.1'
  };
  }



  createRegistroAlumnos():any{
    return{
      nombre:'Koyi',
      apellido:'Ruby Guailla',
      carrera:'piloto'
    }
  }

  getUsuario(id:string):any{
    return{
      id:id,
      nombre:'Koyi con ID',
      apellido:'Kabuto',
      carrera:'Piloto'
    };
  }


  getOrdenes(estado:string,pagado:string):any{
    return{
      estado:estado,
      pagado:pagado
    };
  }


  crearPerfil(data:any):any{
    return{
      mensaje:'Registro incluido',
      nombre:data.nombre,
      apellido:data.apellido,
      edad:data.edad,
    };
  }

  modificarPerfil(data:any, id: string):any{
    return{
      mensaje:'Registro Modificado',
      id: id,
      nombre:data.nombre,
      apellido:data.apellido,
      edad:data.edad,
    };
  }

  modificarEdadPerfil(data:any, id: string):any{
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