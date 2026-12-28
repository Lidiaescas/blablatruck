/*
  EL PORTERO DE VIAJES:
  Valida las 6 casillas del formulario cuando un conductor publica un viaje desde el móvil.
  NOTA DE SEGURIDAD: Aquí NO pido "driverId" (quién conduce) para que nadie pueda
  suplantar a otro usuario, el ID del conductor lo saco automáticamente de su Token JWT.
*/

import { IsDateString, IsIn, IsNotEmpty, IsNumber, IsOptional, IsPositive, IsString } from "class-validator";

export class CreateTripDto {

    //Ciudad de salida: obligatoria y en texto
    @IsNotEmpty()
    @IsString()
    originCity: string;

    //Ciudad de destino: obligatoria y en texto
    @IsNotEmpty()
    @IsString()
    destinationCity: string;

    //Fecha y hora de salida: debe venir en formato de fecha real ISO (ej. "2027-01-20T10:00:00.000Z")
    @IsDateString()
    departureDate: string;

    //Precio por llevar el paquete
    @IsNumber()
    @IsPositive()
    price: number;

    //Tamaño máximo que cabe en el vehículo:
    @IsIn(['SMALL', 'MEDIUM', 'LARGE'])
    maxPackageSize: string;

    //Notes lleva ? porque no es obligatorio
    @IsOptional()
    @IsString()
    notes?: string;
}