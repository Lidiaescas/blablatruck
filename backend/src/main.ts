//El botón de encendido del servidor (npm run start:dev) ejecuta este archivo, que arranca todo el backend
//Su misión es poner en marcha todo el proyecto y abrir la puerta en el puerto 3000
//Casi nunca se toca, salvo cuando queramos añadir una regla general para toda la aplicación
import { ValidationPipe } from '@nestjs/common';
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);

  //Activamos la validación de datos para toda la aplicación (DTOs). Esto hace que si el cliente envía un dato que no cumple las 
  //reglas, el servidor le devuelve un error 400 y no lo guarda en la base de datos.
  app.useGlobalPipes(new ValidationPipe({
    whitelist: true, //Elimina del objeto final cualquier propiedad que no esté en el DTO
    forbidNonWhitelisted: true, //Si alguien intenta colar un campo tramposo que no están en el DTO, devuelve un error 400
    transform: true, //Transforma los tipos de datos automáticamente (por ejemplo, convierte strings a números si el DTO lo indica)
  }));




  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
