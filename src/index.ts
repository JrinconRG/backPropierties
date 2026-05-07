import express from 'express';
import 'dotenv/config';

// Repositorios
import { PrismaPropiertiesRepository } from './infrastructure/repositories/PrismaPropiertiesRepository.js';
import { PrismaUserRepository } from './infrastructure/repositories/PrismaUserRepository.js';

// Casos de uso
import { PropiertiesUseCases } from './application/use-cases/PropiertiesUseCase.js';
import { UserUseCases } from './application/use-cases/UserUseCase.js';

// Controladores

import { PropiertiesController } from './interfaces/http/controllers/PropiertiesController.js';
import { UserController
 } from './interfaces/http/controllers/UserController.js';


 //rutas
import { createPropiertiesRouter } from './interfaces/http/routes/PropiertiesRoutes.js';
import { createAuthRouter } from './interfaces/http/routes/UserRoutes.js';


// Middlewares

import { errorHandler } from './interfaces/middlewares/errorHandler.js';


const app = express();

const PORT = process.env.PORT || 3000;


// ── Middlewares globale
app.use(express.json());
app.use(express.urlencoded({ extended: true }));



//inyeccion de dependencias
const propiertiesRepository = new PrismaPropiertiesRepository();
const propiertiesUseCases   = new PropiertiesUseCases(propiertiesRepository);
const propiertiesController = new PropiertiesController(propiertiesUseCases);


const userRepository  = new PrismaUserRepository();
const userUseCases    = new UserUseCases(userRepository);
const userController  = new UserController(userUseCases);
app.use((req, _res, next) => {
    console.log(`📨 ${req.method} ${req.url}`);
    next();
});


// ── Rutas 
app.use('/api/v1/auth',       createAuthRouter(userController));
app.use('/api/v1/properties', createPropiertiesRouter(propiertiesController));


app.use((_req, res) => {
    res.status(404).json({ status: 404, message: 'Ruta no encontrada' });
});


app.use(errorHandler);

app.listen(PORT, () => {
    console.log(`
  🚀 Servidor corriendo en: http://localhost:${PORT}

  Auth:
  POST   /api/v1/auth/register
  POST   /api/v1/auth/login

  Properties:
  GET    /api/v1/properties
  GET    /api/v1/properties?location=Medellin&minPrice=100000000&page=1&limit=5
  GET    /api/v1/properties/:id
  POST   /api/v1/properties        🔒
  PUT    /api/v1/properties/:id    🔒
  DELETE /api/v1/properties/:id    🔒

  🔒 Requiere: Authorization: Bearer TOKEN
    `);
});

export default app;