/*
  EL COCINERO DE VIAJES (trips.service.ts):
  Se encarga de hablar con la tabla "Trip" de PostgreSQL para:
  1. Guardar un viaje nuevo asociándolo al conductor logueado.
  2. Buscar todos los viajes disponibles (con opción de filtrar por ciudad de origen y destino).
  3. Ver el detalle de un viaje concreto por su ID.
*/

import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CreateTripDto } from './dto/create-trip.dto';

@Injectable()
export class TripsService {

    //Pedimos a NestJS la conexión a la base de datos PostgreSQL
    constructor(private prisma: PrismaService) { }

    //1. PUBLICAR UN VIAJE NUEVO
    //Recibe dos cosas: el formulario validado (data) y el ID del conductor leído de su pulsera JWT (driverId).
    //No pongo async porque aquí no hago varios pasos encadenados donde el Paso 2 depende del resultado del Paso 1
    create(data: CreateTripDto, driverId: string) {
        return this.prisma.trip.create({
            data: {
                ...data, //vuelca las las 6 propiedades escritas dentro de CreateTripDto
                departureDate: new Date(data.departureDate), //convierte el texto de la fecha en un objeto Fecha real para PostgreSQL
                driverId: driverId // Rellena la Foreign Key con quién conduce este viaje
            }
        })
    }

    //2. BUSCAR LISTA DE VIAJES (Portada y Buscador)
    //Llevan "?" porque los filtros son opcionales: el usuario puede ver todos o filtrar por ciudades.
    findAll(originCity?: string, destinationCity?: string) {
        return this.prisma.trip.findMany({

            //Si el usuario buscó ciudades, filtra por ellas, si vienen vacías, Prisma devuelve TODOS los viajes
            where: { originCity, destinationCity },
            include: { //para que en la lista del móvil salga también el nombre y las estrellas del conductor de cada viaje, sin enseñar su email ni su contraseña
                driver: {
                    //Con "select" elegimos SOLO sus datos públicos (así nunca exponemos su password, email ni teléfono)
                    select: {
                        id: true,
                        firstName: true,
                        lastName: true,
                        rating: true,
                    },
                },
            },
        });
    }

    //3. BUSCAR UN SOLO VIAJE POR SU ID: equivale a "SELECT * FROM Trip WHERE id = ..."
    findOne(id: string) {
        return this.prisma.trip.findUnique({
            where: { id }, //Busca en la tabla Trip la fila cuyo "id" coincida con el recibido
        });
    }
}
