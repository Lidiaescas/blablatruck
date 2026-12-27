
//Importamos las herramientas de NestJS para crear un Guardia (CanActivate) y lanzar errores 401
import { CanActivate, ExecutionContext, Injectable, UnauthorizedException } from "@nestjs/common";
import { JwtService } from "@nestjs/jwt";

@Injectable()
//ese implements CanActivate le dice a NestJS: "esta clase es un Guardia de puertas"
export class AuthGuard implements CanActivate {

    //El guardia pide la máquina de tokens (JwtService) para poder comprobar si las pulseras son auténticas
    constructor(
        private jwtService: JwtService
    ) { }

    //NestJS ejecuta esta función automáticamente antes de dejar entrar a nadie a una ruta protegida.
    //Si devuelve true abre la puerta, si lanza un error cierra la puerta.
    async canActivate(context: ExecutionContext): Promise<boolean> {

        //PASO 1: Abrimos el sobre de la petición HTTP que acaba de llegar desde el móvil
        const request = context.switchToHttp().getRequest();

        //PASO 2: Buscamos si el móvil envió la cabecera "Authorization" (donde viene "Bearer eyJhb...")
        const autHeader = request.headers.authorization;

         //Si no envió ninguna cabecera, no ha iniciado sesión -> bloqueamos el paso con error 401
        if (!autHeader) {
            throw new UnauthorizedException('Debes inicar sesión')
        }

        //PASO 3: Separamos "Bearer eyJhb..." por el espacio ' '.
        //La posición [0] es la palabra "Bearer" y la posición [1] es el código del token.
        const token = autHeader.split(' ')[1];

        //Si enviaron "Bearer" pero olvidaron pegar el código detrás, bloqueamos el paso
        if (!token) {
            throw new UnauthorizedException('Token no encontrado')
        }

        //PASO 4: Intentamos (try) comprobar con nuestra clave secreta que el sello del token es real y no caducó
        try {
            // Si el token es válido, "payload" recupera lo que grabamos dentro ({ sub: id, email: correo 
            const payload = await this.jwtService.verifyAsync(token);
            //Pegamos esos datos en "request.user" para que el Controller sepa quién es la persona que acaba de entrar
            request.user = payload;
            //Devolvemos true: "Pulsera auténtica, ábrele la puerta"
            return true;
        } catch {
            //Si el token era falso, estaba manipulado o caducó, verifyAsync falla y cae aquí 
            throw new UnauthorizedException('Token inválido o caducado')
        }
    }
}        