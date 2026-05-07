import type { Propierties } from '../entities/Propierties.js';


export interface PropiertiesRepository {
    findById(id:number):Promise<Propierties | null>;
    findAll(params: {
        location?: string;
        minPrice?: number;
        maxPrice?: number;
        skip: number; 
        take: number; 
    }): Promise<{ data: Propierties[], total: number }>;
    create(propierties: Omit<Propierties, 'id' | 'createdAt' | 'updatedAt'>): Promise<Propierties |null>;
    update(id: number, data: Partial<Omit<Propierties, 'id' | 'createdAt' | 'updatedAt'>>): Promise<Propierties | null>;
    delete(id: number): Promise<boolean>;


}