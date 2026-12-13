//Este archivo es solo el que escribe el texto "Servidor de BlablaTruck funcionando" de prueba
import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Servidor de BlablaTruck funcionando';
  }
}
