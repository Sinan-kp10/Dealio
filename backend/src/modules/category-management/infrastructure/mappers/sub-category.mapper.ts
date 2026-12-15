import { Prisma } from "../../../../../generated/prisma/client";
import type { SubCategoryEntity, SubCategoryListItemEntity } from "../../domain/entities/category.entity";

export const subCategorySelect = {
  id: true,
  category_id : true,
  name: true,
  status: true
} satisfies Prisma.subcategoriesSelect;

export type subCategoryRecord = Prisma.subcategoriesGetPayload<{ select: typeof subCategorySelect }>;

export const subCategoryListSelect = {
  id: true,
  category_id : true,
  name: true,
  status: true,
  updated_at: true,
  category: {
    select: {
      id: true,
      name: true,
    },
  },
} satisfies Prisma.subcategoriesSelect;

export type subCategoryListRecord = Prisma.subcategoriesGetPayload<{ select: typeof subCategoryListSelect }>;

export class SubCategoryMapper {

  static toEntity(subCategory: subCategoryRecord): SubCategoryEntity {
    return {
      id: subCategory.id,
      categoryId : subCategory.category_id,
      name: subCategory.name,
      status: subCategory.status,
    };
  }

  static toListItemEntity(subCategory: subCategoryListRecord): SubCategoryListItemEntity {
    return {
      id: subCategory.id,
      categoryId: subCategory.category_id,
      categoryName: subCategory.category.name,
      name: subCategory.name,
      status: subCategory.status,
      updatedAt: subCategory.updated_at,
    };
  }
}
