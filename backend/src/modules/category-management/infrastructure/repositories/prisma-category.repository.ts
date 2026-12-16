import { prisma } from "../../../../infrastructure/database/prisma/prisma-client";
import type {
    ActiveCategoryEntity,
    CategoryEntity,
    CategoryListFiltersData,
    CategoryListItemEntity,
    CategoryStatus,
    PaginatedCategoryEntity,
    UpdatedCategoryFieldsData,
} from "../../domain/entities/category.entity";
import { ICategoryRepository } from "../../domain/repositories/category.repository";
import { categorySelect, CategoryMapper } from "../mappers/category.mapper";

export class PrismaCategoryRepository implements ICategoryRepository {
    
    findById = async (id: string): Promise<CategoryListItemEntity | null> => {
        const category = await prisma.categories.findUnique({
            where: { id },
            select: categorySelect,
        });

        return category ? CategoryMapper.toEntity(category) : null;
    }

    findCategories = async (filters: CategoryListFiltersData): Promise<PaginatedCategoryEntity> => {
        const DEFAULT_LIMIT = 5;

        const { search, limit, page, status } = filters;
        const searchTerm = search?.trim();
        const pageSize = limit || DEFAULT_LIMIT;

        const where = {
            ...(status ? { status } : {}),
            ...(searchTerm
                ? {
                    name: {
                        contains: searchTerm,
                        mode: "insensitive" as const,
                    },
                }
                : {}),
        };

        const [categories, total] = await Promise.all([
            prisma.categories.findMany({
                where,
                skip: (page - 1) * pageSize,
                take: pageSize,
                orderBy: { created_at: "desc" },
                select: categorySelect,
            }),
            prisma.categories.count({ where }),
        ]);

        return {
            items: categories.map(CategoryMapper.toEntity),
            page,
            limit: pageSize,
            total,
            totalPages: Math.ceil(total / pageSize),
        };
    }

    findByName = async (name: string): Promise<CategoryEntity | null> => {
        const category = await prisma.categories.findUnique({
            where: {
                name: name,
            },
        })

        return category
    }

    createCategory = async (name : string, status : CategoryStatus): Promise<CategoryEntity> => {
        
        const category = await prisma.categories.create({
            data : {
                name : name,
                status : status
            },
            select : {
                id : true,
                name : true,
                status : true
            }
        })

        return {
            id: category.id,
            name: category.name,
            status: category.status,
        };
    }

    updateCategory = async (id : string, data : UpdatedCategoryFieldsData): Promise<CategoryEntity> => {
        const category = await prisma.categories.update({
            where : {id},
            data : {
                name : data.name,
                status : data.status
            },
            select : {
                id : true,
                name : true,
                status : true
            }

        })

        return {
            id: category.id,
            name: category.name,
            status: category.status,
        };
    }

    findActiveCategoriesWithSubcategories = async (): Promise<ActiveCategoryEntity[]> => {
        const categories = await prisma.categories.findMany({
            where: {
                status: "ACTIVE",
            },
            select: {
                id: true,
                name: true,
                subcategories: {
                    where: {
                        status: "ACTIVE",
                    },
                    select: {
                        id: true,
                        name: true,
                    },
                    orderBy: {
                        name: "asc",
                    },
                },
            },
            orderBy: {
                name: "asc",
            },
        });

        return categories;
    };
}
