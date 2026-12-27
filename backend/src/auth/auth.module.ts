/*Este archico es la "caja de conexiones" que reúne a los trabajadores de auth y les enchufa las herramientas que van a necesitar.

Hace 3 cosas:

controllers: [AuthController] → Registra quién es el camarero de este departamento.
providers: [AuthService] → Registra quién es el cocinero de este departamento.
imports: [JwtModule.register(...)] → Aquí traemos y enchufamos la "máquina de fabricar pulseras VIP 
(quién puede entrar y hacer cosas en la app y quién no)" (JwtModule) configurada con dos ajustes:*/

import 'dotenv/config';
import { Module } from '@nestjs/common';
import { JwtModule } from '@nestjs/jwt';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';

@Module({
  // imports: Traemos la máquina de fabricar tokens JWT configurada con nuestra clave secreta
  imports: [
    JwtModule.register({
      global:true, //Permite verificar tokens en toda la app (para que el guardia pueda verificar pulseras en cualquier departamento de la app, como Viajes o Paquetes)
      secret: process.env.JWT_SECRET, //Lee la frase secreta que escribí en .env
      signOptions: { expiresIn: '7d' } // La sesión en el móvil durará 7 días abierta
    })
  ],
  providers: [AuthService],
  controllers: [AuthController]
})
export class AuthModule { }
