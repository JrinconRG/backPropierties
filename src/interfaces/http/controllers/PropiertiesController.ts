import { Request, Response ,NextFunction} from 'express';
import { PropiertiesUseCases } from '../../../application/use-cases/PropiertiesUseCase.js';


export class PropiertiesController {
    constructor(private readonly propiertiesUseCases: PropiertiesUseCases){}


    //get /api/v1/propierties

    async getAll(req: Request, res:Response , next:NextFunction){
        try{
            const query = res.locals.query ?? req.query;
            const result = await this.propiertiesUseCases.getAllPropierties(query);
                return res.status(200).json(result);        
            }catch(error){
                next(error); 
            }

    }
    // GET /api/v1/properties/:id
    async getById(req:Request, res:Response, next:NextFunction){
        try{
            const {id } = req.params;
            const resultado =  await this.propiertiesUseCases.getPropiertiesById(Number(id));
            return res.status(200).json(resultado);
        

        }catch(error){
            next(error);
        }
    }
    //`POST /api/v1/properties` 

    async create(req:Request, res:Response, next:NextFunction){
        try{
            const data = req.body;
            const userId = (req as any).user.id;
            const creado = await this.propiertiesUseCases.createPropierties(data, Number(userId));
            return res.status(200).json(creado);

        }catch(error){
            next(error);
        }

    }

    //`PUT /api/v1/properties/:id
    async update( req:Request, res:Response, next:NextFunction){
        try{
            const {id} = req.params;
            const data = req.body;
            const userId =(req as any).user.id;
            const actualizado = await this.propiertiesUseCases.updatePropierties(Number(id), data ,Number(userId));
            return res.status(200).json(actualizado);

        }catch(error){
            next(error)
        }
    }


    //`DELETE /api/v1/properties/:id`

    async delete( req:Request,res:Response, next:NextFunction){
        try{
            const {id} = req.params;
            const userId =(req as any).user.id;

            await this.propiertiesUseCases.deletePropierties(Number(id) , Number(userId));
            return res.status(204).json({ message: "Eliminado con éxito" })
        }catch(error){
            next(error)
        }
    }

}