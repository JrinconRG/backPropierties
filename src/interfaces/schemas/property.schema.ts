import { z } from 'zod';

export const getPropertiesSchema = z.object({
  query: z.object({
    location: z.string().optional(),
    minPrice: z.string().optional().transform(Number),
    maxPrice: z.string().optional().transform(Number),
    page: z.string().optional().default("1").transform(Number),
    limit: z.string().optional().default("5").transform(Number),
  })
});


export const createPropertiesSchema = z.object({
    body: z.object({
        title:     z.string().min(1,"El título es requerido").min(3, "Mínimo 3 caracteres"),
        price:     z.number().positive("El precio debe ser positivo"),
        location:  z.string() .min(1, "La ubicación es requerida").min(2),
        available: z.boolean(),
    })
});


export const updatePropertiesSchema = z.object({
    params: z.object({
        id: z.string().transform(Number).refine(n => n > 0, "ID debe ser un número positivo")
    }),
    body: z.object({
        title:     z.string().min(3).optional(),
        price:     z.number().positive().optional(),
        location:  z.string().min(2).optional(),
        available: z.boolean().optional(),
    }).refine(data => Object.keys(data).length > 0, "Debes enviar al menos un campo para actualizar")
});

export const propertyIdSchema = z.object({
    params: z.object({
        id: z.string().transform(Number).refine(n => n > 0, "ID debe ser un número positivo")
    })
});
