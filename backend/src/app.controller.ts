//Qué es: Es un archivo de ejemplo que NestJS creó solo el primer día.
//Para qué sirve: Atiende únicamente la portada vacía http://localhost:3000/ (sin /users ni nada detrás) 
//para devolver el mensaje "Hello World!".
//En proyectos reales solo se deja para comprobar rápido que el servidor está encendido, pero no forma 
//parte de la lógica de la app (no sabe nada de usuarios, ni de viajes, ni de la base de datos).

import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }
}
