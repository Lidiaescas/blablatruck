//El botón de encendido del servidor (npm run start:dev) ejecuta este archivo, que arranca todo el backend
//Su misión es poner en marcha todo el proyecto y abrir la puerta en el puerto 3000
//Casi nunca se toca, salvo cuando queramos añadir una regla general para toda la aplicación
import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  await app.listen(process.env.PORT ?? 3000);
}
void bootstrap();
