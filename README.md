# 🚚 BlablaTruck

**BlablaTruck** es un proyecto personal en el que estoy creando una aplicación móvil parecida a BlaBlaCar, pero enfocada en transportar paquetes y objetos en lugar de personas. La idea es conectar a alguien que necesita enviar algo a otra ciudad con un particular que ya va a hacer ese viaje en coche y tiene hueco libre en el maletero.

Estoy desarrollando la aplicación paso a paso desde cero para poner en práctica lo que voy aprendiendo y afianzar conocimientos tanto de Backend como de desarrollo móvil.

> 🚧 **Estado actual:** Proyecto en construcción (avanzando actualmente con la parte del servidor).

## 🛠️ Tecnologías que estoy utilizando

* **Lenguaje:** TypeScript
* **Backend (en progreso):** Node.js y NestJS
* **Base de datos:** PostgreSQL con Prisma ORM
* **App Móvil (próximamente):** React Native con Expo (para Android e iOS)
* **Control de versiones:** Git y GitHub

## 🗄️ Cómo he organizado la Base de Datos

De momento he diseñado tres tablas principales relacionadas entre sí en PostgreSQL:
* **`User`:** Para los usuarios registrados (una misma cuenta sirve tanto para enviar un paquete como para publicar un viaje como conductor).
* **`Trip`:** Los viajes que publican los conductores (ciudad de origen y destino, fecha, precio y espacio disponible).
* **`Package`:** Los paquetes que se quieren enviar, que incluyen un estado del envío y un código PIN de 4 cifras (`deliveryPin`) para confirmar que el paquete se ha entregado en mano correctamente.

## 📌 Qué llevo hecho y siguientes pasos

- [x] Configuración inicial del proyecto y repositorio en Git
- [x] Creación del servidor con NestJS y conexión con PostgreSQL mediante Prisma
- [x] Diseño de las tablas (`User`, `Trip`, `Package`) y primera migración de base de datos
- [x] Primeras rutas de la API para usuarios (`GET /users`, `GET /users/:id` y `POST /users`)
- [x] Validar los datos de entrada (DTOs) y encriptar las contraseñas con `bcrypt`
- [ ] Añadir inicio de sesión (Login con JWT)
- [ ] Crear las rutas para publicar y buscar viajes y paquetes
- [ ] Empezar las pantallas de la app móvil con React Native y Expo
