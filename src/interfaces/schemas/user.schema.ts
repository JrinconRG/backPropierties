import { z } from 'zod';

export const createUserSchema = z.object({
    body: z.object({
        name:     z.string().min(6, "Mínimo 6 caracteres"),
        user: z.string().min(6, "Mínimo 6 caracteres"),
        password: z.string().min(10, "Mínimo 10 caracteres"),
    })
});

export const loginUserSchema = z.object({
    body: z.object({
        user:     z.string({ error: "El usuario es requerido" }),
        password: z.string({ error: "La contraseña es requerida" }),
    })
});
