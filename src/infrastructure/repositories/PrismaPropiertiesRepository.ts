import { PropiertiesRepository } from "../../domain/repositories/PropiertiesRepository.js";
import { prisma } from "../database/prisma.js";
import type { Propierties } from "../../domain/entities/Propierties.js";

export class PrismaPropiertiesRepository implements PropiertiesRepository {
  async findById(id: number): Promise<Propierties | null> {
    return await prisma.property.findUnique({
      where: { id },
    });
  }

  async create(
    propierties: Omit<Propierties, "id" | "createdAt" | "updatedAt">,
  ): Promise<Propierties | null> {
    return await prisma.property.create({
      data: propierties,
    });
  }

  async delete(id: number): Promise<boolean> {
    try {
      await prisma.property.delete({ where: { id } });
      return true;
    } catch (error) {
      console.error(`Error deleting property with id ${id}:`, error);
      return false;
    }
  }

  async update(
    id: number,
    data: Partial<Omit<Propierties, "id" | "createdAt" | "updatedAt">>,
  ): Promise<Propierties | null> {
    return await prisma.property.update({
      where: { id },
      data: data,
    });
  }

    async findAll(params: {
        location?: string;
        minPrice?: number;
        maxPrice?: number;
        skip: number;
        take: number;
      }) {
        const where = {
          AND: [
            params.location
              ? {
                  location: {
                    contains: params.location,
                    mode: 'insensitive' as const,
                  },
                }
              : {},

            params.minPrice
              ? {
                  price: {
                    gte: params.minPrice,
                  },
                }
              : {},

            params.maxPrice
              ? {
                  price: {
                    lte: params.maxPrice,
                  },
                }
              : {},
          ],
        };

        const [data, total] = await Promise.all([
          prisma.property.findMany({
            where,
            skip: params.skip,
            take: params.take,
          }),
          prisma.property.count({ where }),
        ]);

        return { data, total };
      }
}

