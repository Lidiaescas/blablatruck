//Es la carpeta del "Departamento de Usuarios". Su única función es decir: 
//"Aquí trabajan juntos UsersController y UsersService

import { Module } from '@nestjs/common';
import { UsersService } from './users.service';
import { UsersController } from './users.controller';

@Module({
  providers: [UsersService],
  controllers: [UsersController]
})
export class UsersModule { }
