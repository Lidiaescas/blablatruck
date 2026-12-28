/*
  EL CAMARERO DE VIAJES:
  Recibe las peticiones en http://localhost:3000/trips:
  - Publicar viaje (POST /trips): Privada, exige pulsera JWT con AuthGuard.
  - Buscar viajes (GET /trips): Pública, cualquiera puede ver rutas o filtrar por ciudades.
  - Ver un viaje (GET /trips/:id): Pública, muestra la ficha de un viaje concreto.
*/

import { Body, Controller, Get, Param, Post, Query, Request, UseGuards } from '@nestjs/common';
import { AuthGuard } from '../auth/auth.guard';
import { TripsService } from './trips.service';
import { CreateTripDto } from './dto/create-trip.dto';

//Todas las rutas de este archivo empiezan por: http://localhost:3000/trips
@Controller('trips')
export class TripsController {

    //Pedimos al cocinero de viajes y lo guardamos en "this.tripsService"
    constructor(private tripsService: TripsService) { }

    //RUTA 1: POST http://localhost:3000/trips (Publicar un viaje)
    //@UseGuards(AuthGuard) exige que el conductor esté logueado y traiga su Token JWT
    @UseGuards(AuthGuard) 
    @Post()
    //@Body() data: CreateTripDto:
    //Abre el JSON del formulario que envió el móvil (Madrid, Valencia, fecha, 18.5 €, tamaño, notas), 
    //comprueba con el portero CreateTripDto que esté todo bien escrito, y lo guarda en la variable data

    //@Request() req: any:
    //Recoge el sobre que acaba de revisar tu Guardia (AuthGuard), donde viene pegada la etiqueta req.user 
    //con los datos de la pulsera VIP del usuario (su ID req.user.sub)
    create(@Body() data: CreateTripDto, @Request() req: any) {
        //Pasamos al cocinero las 6 casillas del formulario (data) + el ID de la pulsera (req.user.sub)
        return this.tripsService.create(data, req.user.sub);

    }

    //RUTA 2: GET http://localhost:3000/trips (Ver todos o filtrar: /trips?originCity=Madrid)
    //No lleva AuthGuard para que cualquier visitante pueda buscar viajes disponibles
    @Get()
    findAll(
        //@Query lee los filtros opcionales (?) que van detrás del signo "?" en la URL
        @Query('originCity') originCity?: string,
        @Query('destinationCity') destinationCity?: string,
    ) {
        return this.tripsService.findAll(originCity, destinationCity);

    }

    //RUTA 3: GET http://localhost:3000/trips/:id (Ver un viaje concreto por su código ID)
    @Get(':id')
    findOne(@Param('id') id: string) {
        return this.tripsService.findOne(id);
    }
}
