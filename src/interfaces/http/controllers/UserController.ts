import { Request, Response ,NextFunction} from 'express';
import { UserUseCases } from '../../../application/use-cases/UserUseCase.js';

export class UserController{
    constructor(private readonly userUseCases : UserUseCases){}

    // POST /api/v1/auth/register

    async register(req:Request, res:Response, next:NextFunction){
        try{
            const data = req.body;
            const creado = await this.userUseCases.createUser(data);
            return res.status(200).json(creado);
        }catch(error){
            next(error);
        }
    }

    // POST /api/v1/auth/register
    async login(req:Request, res:Response, next:NextFunction){
        try{
            const {user, password} = req.body;
            const token = await this.userUseCases.login({user, password});
            return res.status(200).json({"token": token});


        }catch (error) {
            next(error);
        }
    }
}