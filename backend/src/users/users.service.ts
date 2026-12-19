//Para qué sirve: Es el único archivo que tiene permiso para hablar con PostgreSQL (a través de Prisma) 
//para gestionar la tabla User:
//Buscar la lista de usuarios (findAll).
//Buscar un usuario concreto por su ID (findOne).
//Guardar un usuario nuevo en la base de datos (create).
//Recuerda que trabaja en equipo con su pareja, users.controller.ts, que es el "camarero" que recibe 
//la visita en http://localhost:3000/users y llama a este users.service.ts para que haga el trabajo.

//Importamos ConflictException para avisar con un error limpio (409) si un email ya existe
import { ConflictException, Injectable } from '@nestjs/common';
//Importamos bcrypt para encriptar contraseñas
import * as bcrypt from 'bcryptjs';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';

//@Injectable() marca esta clase como un "Cocinero" (Service) que puede usarse en el Controller
@Injectable()
export class UsersService {

  //INYECCIÓN DE DEPENDENCIAS: En el constructor le pedimos a NestJS que nos traiga
  //el enchufe de la base de datos (this.prisma) ya listo para usar
  constructor(private prisma: PrismaService) {}

  //1. Buscar TODOS los usuarios(ocultando siempre la contraseña con omit): equivale a hacer "SELECT * FROM User" en SQL
  findAll() {
    return this.prisma.user.findMany({
      omit: { password: true },
    });
  }

  //2. Buscar UN SOLO usuario por su ID (ocultando también su contraseña): equivale a "SELECT * FROM User WHERE id = ..."
  findOne(id: string) {
    return this.prisma.user.findUnique({ where: { id }, // Busca la fila donde la columna "id" coincida con el id recibido
      omit: { password: true },
    });
  }

  //3. Crear un usuario nuevo ("async" porque consultar y encriptar lleva unos milisegundos): equivale a "INSERT INTO User (...) VALUES (...)"
  //create(data: any) {
  async create(data: CreateUserDto) {
    //Comprobamos primero si ya hay alguien con ese email en PostgreSQL
    const existingUser = await this.prisma.user.findUnique({
      where: { email: data.email },
    });

    //Si ya existe, devolvemos un aviso claro en vez de aquel error 500
    if (existingUser) {
      throw new ConflictException(
        'Ya existe un usuario registrado con ese email',
      );
    }

    //Encriptamos la contraseña con 10 vueltas de seguridad (ej. "123456" -> "$2b$10$...")
    const hashedPassword = await bcrypt.hash(data.password, 10);
    //Guardamos el usuario en PostgreSQL (en la tabla User, los datos (nombre, email, etc.)) con la contraseña encriptada
    return this.prisma.user.create({ 
      data: {
        ...data,  //Atajo (Spread Operator) que copia todos los campos que traía nuestra variable "data"
        password: hashedPassword  //Y sobrescribe solo "password" con la versión encriptada. Para machacar la contraseña original y guardar solo la encriptada

        /* TRADUCCIÓN: Esas 2 líneas de arriba (...data + password) equivalen exactamente a escribir a mano:
           firstName: data.firstName,
           lastName: data.lastName,
           email: data.email,
           phone: data.phone,
           password: hashedPassword,
        */
      },
      //La contraseña encriptada SÍ se queda guardada dentro de PostgreSQL,
      //pero con "omit" la borramos de los datos de confirmación que el servidor
      //devuelve hacia fuera (a la app móvil / ventana Response) por seguridad:
      omit: {
        password: true,
      },
    });
  }
}
    
