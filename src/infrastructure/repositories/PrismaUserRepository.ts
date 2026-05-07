import { UserRepository } from "../../domain/repositories/UserRepository.js";
import { prisma } from "../database/prisma.js";
import type { User } from "../../domain/entities/User.js";

export class PrismaUserRepository implements UserRepository{
    async create(user: Omit<User, "id">): Promise<User | null> {
        return await prisma.user.create({
            data:user
        });
    }

    async findByUser(user: string): Promise<User | null> {
        return await prisma.user.findUnique({
            where:{user}
        });
    }


    
}