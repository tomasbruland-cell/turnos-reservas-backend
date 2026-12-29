# Sistema Backend de Turnos y Reservas

API REST para gestionar servicios y reservas.

## Tecnologías
Node.js, Express, MongoDB Atlas, Mongoose, Zod, Handlebars y Socket.io.

## Arquitectura
routes → controllers → services → repositories → DAO → models

## Instalación
Requiere Node.js 20.19 o superior.

1. `npm install`
2. Copiar `.env.example` como `.env` y completar las variables
3. `npm run dev`

## Endpoints
| Método | Ruta | Descripción |
|---|---|---|
| GET | /api/services | Lista con filtros, orden y paginación |
| GET | /api/services/:id | Un servicio |
| POST | /api/services | Crear |
| PUT | /api/services/:id | Modificar |
| DELETE | /api/services/:id | Borrar |
| GET | /api/bookings | Lista de reservas |
| GET | /api/bookings/:id | Una reserva |
| POST | /api/bookings | Crear reserva |
| POST | /api/bookings/:id/services/:serviceId | Asociar servicio |
| DELETE | /api/bookings/:id | Borrar reserva |

Parámetros de /api/services: `category`, `available`, `sortBy` (price, name, duration), `order` (asc, desc), `page`, `limit`.

## Vista
`http://localhost:8080` muestra los servicios y se actualiza en tiempo real.