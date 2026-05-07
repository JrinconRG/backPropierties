import { Request, Response, NextFunction } from 'express';
import { AppError } from '../../domain/errors/AppError.js';

import { ZodError } from 'zod';
import jwt from 'jsonwebtoken';
import { Prisma } from '@prisma/client';

export const errorHandler = (
  err: Error, 
  req: Request, 
  res: Response, 
  next: NextFunction
) => {
  //  401(no autorizado) `404` -> no encontrado
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: err.statusCode,
      message: err.message
    });
  }

  // error q lanza zod (datos inválidos)
  if (err instanceof  ZodError) {
    return res.status(400).json({
      status: 400,
      message: "Datos inválidos",
      errors: err.issues.map(issue => ({
        path: issue.path,
        message: issue.message
      }))
    });
  }

  //error de JWR
  if(err instanceof jwt.TokenExpiredError){
    return res.status(401).json({
      status:401,
      message: "Token Expirado"
    });
  }

  if (err instanceof jwt.JsonWebTokenError) {
    return res.status(401).json({
      status: 401,
      message: "Token inválido"
    });
  }

    // Errores de Prisma
  if (err instanceof Prisma.PrismaClientKnownRequestError) {
    if (err.code === 'P2002') {
      return res.status(400).json({
        status: 400,
        message: "Ya existe un registro con ese valor único"
      });
    }

  if (err.code === 'P2025') {
      return res.status(404).json({
        status: 404,
        message: "Registro no encontrado"
      });
    }
  }





  // Error interno (500)
  console.error(err);
  // Error interno desconocido (500)

  return res.status(500).json({
    status: 500,
    message: "Error interno del servidor"
  });
};