import { Router } from 'express';
import { PropiertiesController } from '../controllers/PropiertiesController.js';
import { validate } from '../../middlewares/validate.middleware.js';
import { createPropertiesSchema, getPropertiesSchema, updatePropertiesSchema,propertyIdSchema } from '../../schemas/property.schema.js';

import { authMiddleware } from '../../middlewares/auth.middleware.js';
export const createPropiertiesRouter = (controller: PropiertiesController): Router => {
    const router = Router();

    // GET con validacion de Query Params (parameteos y filtros)
    router.get('/', validate(getPropertiesSchema), controller.getAll.bind(controller));
    
    router.get('/:id',validate(propertyIdSchema), controller.getById.bind(controller));
    // POST con validacion de Body
    router.post('/',  authMiddleware, validate(createPropertiesSchema), controller.create.bind(controller));
    router.put('/:id',authMiddleware, validate(updatePropertiesSchema) ,controller.update.bind(controller));
    router.delete('/:id', authMiddleware, validate(propertyIdSchema),controller.delete.bind(controller));

    return router;
};