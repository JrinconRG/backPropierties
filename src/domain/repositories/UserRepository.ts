import type { User } from "../entities/User.js";

export interface UserRepository{
    create(user:Omit<User, 'id'>):Promise<User|null>; 
    findByUser(user:string): Promise<User|null>;
}