import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { AppError } from '../../domain/errors/AppError.js';


export const authMiddleware = (req: Request, res: Response, next: NextFunction) => {
    // 1. Busca el header
    const authHeader = req.headers.authorization;

    
    if (!authHeader?.startsWith('Bearer ')) {
        return next(new AppError('Token no proporcionado', 401));
    }

    const token = authHeader.split(' ')[1];

     try {
        const payload = jwt.verify(token, process.env.JWT_SECRET!);
        (req as any).user = payload; 
        next();
    } catch  {
        next(new AppError('Token inválido o expirado', 401));
    }
};

