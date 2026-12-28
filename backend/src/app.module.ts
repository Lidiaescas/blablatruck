//(El Jefe): Es el módulo principal que reúne a todos los departamentos del proyecto 
//(PrismaModule, UsersModule, y cuando los cre, también TripsModule y PackagesModule). 
//Si un módulo no está apuntado aquí, para el servidor no existe.

import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { UsersModule } from './users/users.module';
import { AuthModule } from './auth/auth.module';
import { TripsModule } from './trips/trips.module';

@Module({
  imports: [PrismaModule, UsersModule, AuthModule, TripsModule],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
