import { Router } from 'express';
import { UserController } from '../controllers/UserController.js';
import { validate } from '../../middlewares/validate.middleware.js';


import { createUserSchema , loginUserSchema } from '../../schemas/user.schema.js';
export const createAuthRouter = (controller: UserController): Router => {
    const router = Router();

    router.post('/register',validate(createUserSchema), controller.register.bind(controller));
    router.post('/login', validate(loginUserSchema),   controller.login.bind(controller));

    return router;
};
