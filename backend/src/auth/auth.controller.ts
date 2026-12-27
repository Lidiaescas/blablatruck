/*
  RESUMEN DE CÓMO TRABAJAN JUNTOS LOS 4 ARCHIVOS DE LA CARPETA "auth":

  1. dto/login.dto.ts (El Portero):
     Revisa la entrada: comprueba que el móvil envíe solo un email válido
     (con @) y un password que no esté vacío. Si están mal, los frena aquí.

  2. auth.controller.ts (El Camarero):
     Escucha la ruta POST http://localhost:3000/auth/login, recoge los datos
     que dejó pasar el portero, se los pasa al cocinero y devuelve la respuesta.

  3. auth.service.ts (El Cocinero):
     Busca al usuario en PostgreSQL, comprueba con bcrypt.compare si su
     contraseña coincide con la encriptada y, si acierta, fabrica el Token JWT.

  4. auth.module.ts (El Organizador - este archivo):
     Une al Camarero con el Cocinero y deja enchufada la máquina de tokens
     (JwtModule) configurada con nuestra clave secreta del archivo .env.
*/

//Importamos las 3 herramientas de NestJS para crear rutas (@Controller, @Post) y abrir el JSON (@Body)
import { Body, Controller, Post, Get, Request, UseGuards } from '@nestjs/common';
import { AuthGuard } from './auth.guard';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

//@Controller('auth') indica que todas las rutas de este archivo empiezan por: http://localhost:3000/auth
@Controller('auth')
export class AuthController {

   //El camarero (AuthController) pide en su constructor que le traigan al cocinero (AuthService)
   constructor(
      private authService: AuthService
   ) { }

   //@Post('login') suma "/login" a "/auth": crea la ruta final: POST http://localhost:3000/auth/login
   @Post('login')

   //@Body() extrae el JSON enviado desde el móvil, LoginDto verifica que cumpla las reglas,
   //y si todo es válido, lo guarda dentro de la caja (variable) "data"
   login(@Body() data: LoginDto) {
      //El camarero le pasa "data" (email y password) al cocinero y devuelve el token resultante al móvil
      return this.authService.login(data);
   }

   //PASO 1: @UseGuards(AuthGuard) coloca al Guardia vigilando esta puerta.
  //Antes de entrar aquí, NestJS ejecuta auth.guard.ts para exigir un Token JWT válido.
  @UseGuards(AuthGuard)
  //PASO 2: @Get('profile') crea la ruta privada: GET http://localhost:3000/auth/profile
  @Get('profile')
  //PASO 3: @Request() req recoge el "sobre" de la petición que acaba de revisar el Guardia
  //(donde el Guardia pegó los datos de la pulsera en request.user)
  getProfile(@Request() req: any) {
    //PASO 4: Devolvemos req.user al móvil (contiene el ID "sub" y el "email" del usuario logueado)
    return req.user;
  }
}
