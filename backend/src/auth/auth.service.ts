//Este es el cocinero del Login: 
//Comprueba si el email y la contraseña coinciden con PostgreSQL y fabrica el Token JWT (la pulsera VIP).

//UnauthorizedException lanza el error HTTP 401 ("No autorizado"), el estándar cuando falla un login
import { Injectable, UnauthorizedException } from '@nestjs/common';
//JwtService es la máquina que fabrica y firma los tokens usando tu JWT_SECRET del archivo .env
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcryptjs';
import { PrismaService } from "../prisma/prisma.service";
import { LoginDto } from "./dto/login.dto";

@Injectable()
export class AuthService {

    //Pedimos a NestJS dos herramientas: la base de datos (prisma) y la máquina de tokens (jwtService)
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService
    ) { }

    //const es la palabra usada para crear una "caja" con nombre (una variable) donde guardar un resultado y poder usarlo en las líneas de abajo.

    //Ponemos "async" para poder usar "await" dentro (obligando al código a esperar
    //a que PostgreSQL o bcrypt terminen cada paso antes de saltar a la siguiente línea)
    async login(loginDto: LoginDto) {

        //PASO 1: Buscamos en PostgreSQL si existe un usuario con ese email.
        //(Aquí NO ponemos "omit: { password: true }" porque necesitamos leer user.password en el Paso 2)
        const user = await this.prisma.user.findUnique({
            where: { email: loginDto.email }
        });

        //Truco de seguridad: Decimos "Email o contraseña incorrectos" (sin especificar cuál falló)
        //para no darle pistas a un atacante sobre qué correos están registrados en tu app.
        if (!user) {
            throw new UnauthorizedException('Email o contraseña incorrectos');
        }

        //PASO 2: Comparamos la contraseña escrita ahora (loginDto.password) con la encriptada
        //guardada en PostgreSQL (user.password, el código "$2a$10$..."). Devuelve true o false.
        const isPaswordValid = await bcrypt.compare(
            loginDto.password,
            user.password
        );

        if (!isPaswordValid) {
            throw new UnauthorizedException('Email o contraseña incorrectos');
        }

        //PASO 3: Si es el usuario de verdad, fabricamos su "pulsera VIP" (Token JWT).
        //Dentro del token grabamos quién es:
        //"sub" (viene de "Subject", el titular): es el nombre estándar mundial en JWT para guardar el ID del usuario.
        //"email": su correo electrónico.
        const token = await this.jwtService.signAsync({
            sub: user.id,
            email: user.email,
        });

        //PASO 4: Devolvemos el token al móvil en formato JSON para que lo guarde
        return {
            access_token: token,
        };
    }
}
