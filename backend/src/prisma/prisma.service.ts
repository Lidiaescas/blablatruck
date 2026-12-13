//Es el archivo que abre la conexión con mi PostgreSQL 18 (this.$connect()) en cuanto arranco el servidor,
//para que cualquier Service (como users.service.ts) pueda hacer consultas a las tablas.

// Importamos Injectable (para poder usar esta clase en otros archivos)
// y OnModuleInit (para ejecutar algo automáticamente nada más arrancar el servidor)
import { Injectable, OnModuleInit } from '@nestjs/common';

// Importamos PrismaClient, que es la librería que sabe hablar con PostgreSQL
import { PrismaClient } from '@prisma/client';

// @Injectable() le dice a NestJS: "Esta clase se puede inyectar (prestar) a otros servicios"
@Injectable()
// "extends PrismaClient" hace que nuestro servicio herede todas las tablas (user, trip, package)
export class PrismaService extends PrismaClient implements OnModuleInit {
  
  // Esta función se ejecuta sola en el segundo en que enciendes el servidor (npm run start:dev)
  async onModuleInit() {
    // Abre la conexión en vivo con tu base de datos PostgreSQL 18
    await this.$connect();
  }
}