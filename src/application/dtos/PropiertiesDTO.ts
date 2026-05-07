
export interface CreatePropiertiesDTO{
    title: string;
    price: number;
    location: string;
    available:boolean;
    userId:number;

}

export interface UpdatePropiertiesDTO{
    title?: string;
    price?: number;
    location?: string;
    available?:boolean;

}


export interface GetPropiertiesQueryDTO {
    location?: string;
    minPrice?: number;
    maxPrice?: number;
    page?: number;   
    limit?: number;
}