import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

// @Global() significa: "Haz que este módulo sea visible en todo el proyecto
// sin tener que importarlo manualmente en cada carpeta nueva que creemos"
@Global()
@Module({
  // providers: Qué cocineros/herramientas viven dentro de este módulo
  providers: [PrismaService],
  // exports: Qué herramientas dejamos salir fuera para que las usen otros módulos (como Users)
  exports: [PrismaService],
})
export class PrismaModule {}
