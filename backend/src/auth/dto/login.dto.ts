// Importamos las reglas de validación (etiquetas) desde la librería class-validator
import { IsEmail, IsNotEmpty, IsString } from "class-validator";

//LoginDto es el "portero" de la ruta de Inicio de Sesión:
//comprueba que el usuario envíe solo su email y su contraseña con formato válido.
export class LoginDto {
    //Comprueba que lo escrito tenga formato real de correo (con @ y dominio)
    @IsEmail()
    email: string;

    //En el Login solo exigimos que sea texto (@IsString) y no venga vacío (@IsNotEmpty).
    //No ponemos @MinLength aquí para no bloquear a usuarios antiguos si en el futuro cambiamos el mínimo del registro.
    @IsString()
    @IsNotEmpty()
    password: string;
}   