import { PropiertiesRepository } from "../../domain/repositories/PropiertiesRepository.js";

import { Propierties } from "../../domain/entities/Propierties.js";

import { CreatePropiertiesDTO , UpdatePropiertiesDTO, GetPropiertiesQueryDTO } from "../dtos/PropiertiesDTO.js";


import { AppError } from "../../domain/errors/AppError.js";

export class PropiertiesUseCases{
    
    
    constructor(private readonly propiertiesRepository: PropiertiesRepository){}


    //GET /api/v1/properties

    async getAllPropierties(query:GetPropiertiesQueryDTO): Promise<{ data: Propierties[], total: number ,page:number, limit:number }>{
        const page = query.page || 1;
        const limit = query.limit || 10;

        //calculo de paginacion
        const skip = (page - 1) * limit;

        const { data, total } = await this.propiertiesRepository.findAll({
                location: query.location,
                minPrice: query.minPrice,
                maxPrice: query.maxPrice,
                skip: skip,
                take: limit
            });
            return {
                data,
                total,
                page,
                limit
            };

    }

    // get GET /api/v1/properties/:id`

    async getPropiertiesById(id:number): Promise<Propierties>{

        const propierty = await this.propiertiesRepository.findById(id);
        if (!propierty) {
            throw new AppError(`No se encontró una propiertie con el id: "${id}"`, 404);        }
        return propierty;
    }



    //POST /api/v1/properties`
    async createPropierties(data:CreatePropiertiesDTO, userId:number):Promise<Propierties> {
    
        const newPropierty = await this.propiertiesRepository.create({...data, userId});  

        if(!newPropierty) {
                throw new AppError("No se pudo crear correctamente la propierty", 400);        }
        return newPropierty;

    }
    //PUT /api/v1/properties/:id`

    async updatePropierties(id: number, data:UpdatePropiertiesDTO , userId: number): Promise<Propierties>{
        const existePropierty = await this.propiertiesRepository.findById(id);
        if(!existePropierty){
                throw new AppError(`No se encontro una propiertie con el id: "${id}"`, 404);     
               }
        if(existePropierty.userId !== userId) throw new AppError("no autorizado", 401);


        const updatePropierty = await this.propiertiesRepository.update(id,data);
        if(!updatePropierty) {
                throw new AppError("No se pudo actualizar correctamente la propierty", 400);        }
        return updatePropierty;
    }

    //`DELETE /api/v1/properties/:id`

    async deletePropierties(id: number, userId: number):Promise<void>{
        const propiedad = await this.propiertiesRepository.findById(id)

         if (!propiedad) {
            throw new AppError(`No se encontró una propiertie con el id: "${id}"`, 404);            }

        if(propiedad.userId !== userId) throw new AppError("No autorizado", 401);

        await this.propiertiesRepository.delete(id);

    }






}