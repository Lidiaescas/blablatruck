//Este es el "portero de discoteca" (el DTO). Protege la entrada de datos que vienen del cliente (móvil o navegador) y 
//le dice al cocinero (users.service.ts) si puede pasar o no.
//Si el portero ve que falta algún dato obligatorio, o que el email no es válido, o que la contraseña es demasiado corta, le devuelve
// un error al cliente y no deja pasar a nadie.

// Importamos las reglas de validación (etiquetas) desde la librería class-validator
import { IsEmail, IsNotEmpty, IsString, MinLength } from "class-validator";

// Creamos la clase CreateUserDto: define EXACTAMENTE qué datos permitimos al registrarse.
// Aquí se ve el TypeScript de verdad: cada campo dice que debe ser ": string" (texto).
export class CreateUserDto {
  //Reglas para el nombre: debe ser texto (@IsString) y no puede venir vacío (@IsNotEmpty)
  @IsNotEmpty()
  @IsString()
  firstName: string;

  //Reglas para el apellido: debe ser texto (@IsString) y no puede venir vacío (@IsNotEmpty)
  @IsNotEmpty()
  @IsString()
  lastName: string;

  //Regla para el email: comprueba automáticamente que tenga formato real (con @ y dominio)
  @IsEmail()
  email: string;

  //Reglas para la contraseña: debe ser texto (@IsString) y tener al menos 6 caracteres (@MinLength(6))
  @IsString()
  @MinLength(6)
  password: string;

  //Reglas para el teléfono: debe ser texto (@IsString) y no puede venir vacío (@IsNotEmpty)
  @IsNotEmpty()
  @IsString()
  phone: string;
}
