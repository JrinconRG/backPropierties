#   API Priopierties


API REST para gestión de propiedades, construida con **Node.js**, **Express**, **TypeScript**, **Prisma** y **PostgreSQL**.


## Tecnologías utilizadas
- **Runtime:** Node.js + TypeScript
- **Framework:** Express
- **ORM:** Prisma
- **Base de datos:** PostgreSQL
- **Autenticación:** JWT (jsonwebtoken)
- **Validación:** Zod
- **Seguridad:** bcrypt
- **Arquitectura:** Clean Architecture


## Cómo correr el proyecto
### 1. Clonar el repositorio
 
```bash
git clone https://github.com/JrinconRG/backPropierties.git
cd backPropierties
```
### 2. Instalar dependencias
```bash
npm install
```

### 3. Configurar variables de entorno
Crea un archivo `.env` en la raíz del proyecto con las siguientes variables:
```env
DB_USER=tu_usuario
DB_PASSWORD=tu_contraseña
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nombre_base_de_datos
 
PORT=3000
DATABASE_URL=postgresql://${DB_USER}:${DB_PASSWORD}@${DB_HOST}:${DB_PORT}/${DB_NAME}
JWT_SECRET=tu_clave_secreta_muy_larga_y_aleatoria
```

### 4. Ejecutar migraciones de Prisma
```bash
npx prisma migrate dev
```

### 5. Iniciar el servidor
 
```bash
# Desarrollo
npm run dev
 
# Producción
npm run build
npm start
```


## Endpoints
### 🔓 Auth
 
| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| POST | `/api/v1/auth/register` | Registrar nuevo usuario | No |
| POST | `/api/v1/auth/login` | Iniciar sesión y obtener token | No |
 
### 🏠 Properties
 
| Método | Endpoint | Descripción | Autenticación |
|--------|----------|-------------|---------------|
| GET | `/api/v1/properties` | Listar propiedades (con filtros y paginación) | No |
| GET | `/api/v1/properties/:id` | Obtener propiedad por ID | No |
| POST | `/api/v1/properties` | Crear propiedad | 🔒 Sí |
| PUT | `/api/v1/properties/:id` | Actualizar propiedad (solo el dueño) | 🔒 Sí |
| DELETE | `/api/v1/properties/:id` | Eliminar propiedad (solo el dueño) | 🔒 Sí |

###  Filtros y paginación disponibles
 
```
GET /api/v1/properties?location=Medellin&minPrice=100000000&maxPrice=500000000&page=1&limit=5
```
 
| Parámetro | Tipo | Descripción |
|-----------|------|-------------|
| `location` | string | Filtrar por ciudad o sector |
| `minPrice` | number | Precio mínimo |
| `maxPrice` | number | Precio máximo |
| `page` | number | Página actual (default: 1) |
| `limit` | number | Resultados por página (default: 5) |
 
---


##  Cómo obtener un token
### Paso 1 — Registrar un usuario
 
```http
POST /api/v1/auth/register
Content-Type: application/json
 
{
  "name": "Juan Pérez",
  "email": "juan@test.com",
  "password": "123456"
}
```
 
Respuesta:
```json
{
  "id": 1,
  "name": "Juan Pérez",
  "email": "juan@test.com"
}
```

### Paso 2 — Hacer login

```http
POST /api/v1/auth/login
Content-Type: application/json
 
{
  "email": "juan@test.com",
  "password": "123456"
}
```
 
Respuesta:
```json
{
  "token": "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Paso 3 — Usar el token en rutas protegidas
 
Agrega el token en el header de cada request protegida:
 
```http
Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```
 
---


## 📋 Ejemplos de uso
 
### Crear una propiedad 🔒
 
```http
POST /api/v1/properties
Authorization: Bearer TU_TOKEN
Content-Type: application/json
 
{
  "title": "Apartamento en El Poblado",
  "price": 350000000,
  "location": "El Poblado, Medellín",
  "available": true
}
```
 
Respuesta `201`:
```json
{
  "id": 1,
  "title": "Apartamento en El Poblado",
  "price": 350000000,
  "location": "El Poblado, Medellín",
  "available": true,
  "userId": 1,
  "createdAt": "2026-04-28T00:00:00.000Z"
}
```
 
### Listar propiedades con filtros
 
```http
GET /api/v1/properties?location=Poblado&minPrice=200000000&page=1&limit=5
```
 
Respuesta `200`:
```json
{
  "data": [
    {
      "id": 1,
      "title": "Apartamento en El Poblado",
      "price": 350000000,
      "location": "El Poblado, Medellín",
      "available": true
    }
  ],
  "total": 1,
  "page": 1,
  "limit": 5
}
```
 
### Actualizar una propiedad 
 
```http
PUT /api/v1/properties/1
Authorization: Bearer TU_TOKEN
Content-Type: application/json
 
{
  "price": 400000000,
  "available": false
}
```
 

 

## 🧱 Estructura del proyecto
 
```
src/
├── domain/                         # Capa de dominio (independiente de frameworks)
│   ├── entities/                   # Entidades: User, Propierties
│   ├── repositories/               # Interfaces de repositorios
│   └── errors/                     # AppError personalizado
│
├── application/                    # Casos de uso y DTOs
│   ├── use-cases/                  # PropiertiesUseCases, UserUseCases
│   └── dtos/                       # DTOs de entrada y salida
│
└── infrastructure/                 # Implementaciones concretas
    ├── database/                   # Prisma client
    ├── db/                         # PrismaPropiertiesRepository, PrismaUserRepository
    └── http/
        ├── controllers/            # PropiertiesController, UserController
        ├── routes/                 # Definición de rutas
        ├── middlewares/            # auth, validate, errorHandler
        └── schemas/                # Schemas de Zod
```
 
---
 
##  Decisiones técnicas
 

## 🧠 Decisiones técnicas

- **Prisma sobre SQL nativo:** tipado automático desde el schema, migraciones versionadas y queries con autocompletado reducen errores en tiempo de desarrollo.

- **Zod sobre Joi/class-validator:** inferencia de tipos nativa con TypeScript sin decoradores ni configuración extra. Un solo schema valida y transforma (ej: `"1"` → `1` en query params).

- **Clean Architecture:** el dominio define contratos (interfaces), la infraestructura los implementa. Cambiar Prisma por otro ORM no toca ningún caso de uso.

- **JWT stateless:** no se guarda sesión en base de datos. El token lleva `id` y `email` del usuario — suficiente para verificar identidad y ownership sin consultas adicionales.

- **Ownership en use case, no en middleware:** la verificación de "solo el dueño puede editar" vive en la capa de aplicación, no en la HTTP, porque es una regla de negocio, no de transporte.