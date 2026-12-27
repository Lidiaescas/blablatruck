//1. Vigila las direcciones URL (/users): Gracias a @Controller('users'), escucha todo lo que llegue a 
//http://localhost:3000/users y mira qué quieren hacer:

//¿Vienen con @Get()? → Quieren ver la lista de usuarios.
//¿Vienen con @Get(':id')? → Quieren ver la ficha de un usuario concreto.
//¿Vienen con @Post()? → Quieren registrar un usuario nuevo.

//2. Recoge los datos que trae el visitante:
//Si en la URL venía un código (/users/d7925...), lo extrae con @Param('id').
//Si enviaron un formulario con nombre, email y contraseña, lo extrae con @Body().

//3. Le pasa la nota al Cocinero (users.service.ts) y sirve la respuesta: Llama a la función de users.service.ts, espera a que este busque en PostgreSQL, y le devuelve el resultado (el JSON) al móvil o al navegador.

//Importamos las etiquetas (decoradores) para leer rutas y datos de las peticiones HTTP
import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';

//@Controller('users') significa que TODAS las rutas de este archivo
//empiezan por: http://localhost:3000/users
@Controller('users')
export class UsersController {

  //El camarero (Controller) pide en su constructor que le traigan al cocinero (UsersService)
  constructor(
    private usersService: UsersService) { }

  //Ruta 1: GET http://localhost:3000/users
  //Se activa cuando alguien pide la lista completa de usuarios
  @Get()
  findAll() {
    //El camarero no toca la base de datos, solo le pide la lista al cocinero
    return this.usersService.findAll();
  }

  //Ruta 2: GET http://localhost:3000/users/:id  (ej. /users/d7925111...)
  //":id" significa que esa parte de la dirección URL es variable
  @Get(':id')
  //@Param('id') extrae el código ID que viene escrito en la URL y lo guarda en la variable "id"
  findOne(@Param('id') id: string) {
    //Le pasa ese ID al cocinero para que busque a esa única persona
    return this.usersService.findOne(id);
  }

  //Ruta 3: POST http://localhost:3000/users
  //Se activa cuando alguien envía un formulario para registrar un usuario nuevo
  @Post()
  //@Body() abre el "paquete" (JSON) que envía el cliente y lo guarda en la variable "data"
  //Ahora @Body() obliga a que los datos cumplan las reglas de CreateUserDto
  //create(@Body() data: any)
  create(@Body() data: CreateUserDto) {
    //Le entrega los datos del nuevo usuario al cocinero para que lo guarde en PostgreSQL
    return this.usersService.create(data);
  }
}