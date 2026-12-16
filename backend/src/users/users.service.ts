//Para qué sirve: Es el único archivo que tiene permiso para hablar con PostgreSQL (a través de Prisma) 
//para gestionar la tabla User:
//Buscar la lista de usuarios (findAll).
//Buscar un usuario concreto por su ID (findOne).
//Guardar un usuario nuevo en la base de datos (create).
//Recuerda que trabaja en equipo con su pareja, users.controller.ts, que es el "camarero" que recibe 
//la visita en http://localhost:3000/users y llama a este users.service.ts para que haga el trabajo.

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateUserDto } from './dto/create-user.dto';

//@Injectable() marca esta clase como un "Cocinero" (Service) que puede usarse en el Controller
@Injectable()
export class UsersService {

  //INYECCIÓN DE DEPENDENCIAS: En el constructor le pedimos a NestJS que nos traiga
  //el enchufe de la base de datos (this.prisma) ya listo para usar
  constructor(private prisma: PrismaService) {}

  //1. Buscar TODOS los usuarios: equivale a hacer "SELECT * FROM User" en SQL
  findAll() {
    return this.prisma.user.findMany();
  }

  //2. Buscar UN SOLO usuario por su ID: equivale a "SELECT * FROM User WHERE id = ..."
  findOne(id: string) {
    return this.prisma.user.findUnique({ where: { id } });// Busca la fila donde la columna "id" coincida con el id recibido
  }

  //3. Crear un usuario nuevo: equivale a "INSERT INTO User (...) VALUES (...)"
  //create(data: any) {
  create(data: CreateUserDto) {
    return this.prisma.user.create({ data }); // Guarda en la tabla los datos (nombre, email, etc.) que nos han enviado
  }
}
