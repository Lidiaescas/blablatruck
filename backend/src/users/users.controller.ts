// Importamos las etiquetas (decoradores) para leer rutas y datos de las peticiones HTTP
import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UsersService } from './users.service';

// @Controller('users') significa que TODAS las rutas de este archivo
// empiezan por: http://localhost:3000/users
@Controller('users')
export class UsersController {
  
  // El camarero (Controller) pide en su constructor que le traigan al cocinero (UsersService)
  constructor(private usersService: UsersService) {}

  // Ruta 1: GET http://localhost:3000/users
  // Se activa cuando alguien pide la lista completa de usuarios
  @Get()
  findAll() {
    // El camarero no toca la base de datos, solo le pide la lista al cocinero
    return this.usersService.findAll();
  }

  // Ruta 2: GET http://localhost:3000/users/:id  (ej. /users/d7925111...)
  // ":id" significa que esa parte de la dirección URL es variable
  @Get(':id')
  // @Param('id') extrae el código ID que viene escrito en la URL y lo guarda en la variable "id"
  findOne(@Param('id') id: string) {
    // Le pasa ese ID al cocinero para que busque a esa única persona
    return this.usersService.findOne(id);
  }

  // Ruta 3: POST http://localhost:3000/users
  // Se activa cuando alguien envía un formulario para registrar un usuario nuevo
  @Post()
  // @Body() abre el "paquete" (JSON) que envía el cliente y lo guarda en la variable "data"
  create(@Body() data: any) {
    // Le entrega los datos del nuevo usuario al cocinero para que lo guarde en PostgreSQL
    return this.usersService.create(data);
  }
}