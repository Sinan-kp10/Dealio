import type {
  ActiveCategoryEntity,
  CategoryEntity,
  CategoryListItemEntity,
  PaginatedCategoryEntity,
  PaginatedSubCategoryEntity,
  SubCategoryEntity,
  SubCategoryListItemEntity,
} from "../../domain/entities/category.entity";
import type {CategoryListItemDto,PaginatedCategoryDto,} from "../dto/category-list.dto";
import type { ActiveCategoryDto, CategoryDto } from "../dto/category.dto";
import type {PaginatedSubCategoryDto,SubCategoryDto,SubCategoryListItemDto,} from "../dto/sub-category.dto";

export class CategoryDtoMapper {
  static toCategoryDto(entity: CategoryEntity): CategoryDto {
    return {
      id: entity.id,
      name: entity.name,
      status: entity.status,
    };
  }

  static toCategoryListItemDto(entity: CategoryListItemEntity): CategoryListItemDto {
    return {
      id: entity.id,
      name: entity.name,
      status: entity.status,
      subcategoriesCount: entity.subcategoriesCount,
      updatedAt: entity.updatedAt,
    };
  }

  static toPaginatedCategoryDto(entity: PaginatedCategoryEntity): PaginatedCategoryDto {
    return {
      items: entity.items.map(CategoryDtoMapper.toCategoryListItemDto),
      total: entity.total,
      page: entity.page,
      limit: entity.limit,
      totalPages: entity.totalPages,
    };
  }

  static toActiveCategoryDto(entity: ActiveCategoryEntity): ActiveCategoryDto {
    return {
      id: entity.id,
      name: entity.name,
      subcategories: entity.subcategories,
    };
  }

  static toSubCategoryDto(entity: SubCategoryEntity): SubCategoryDto {
    return {
      id: entity.id,
      name: entity.name,
      categoryId: entity.categoryId,
      status: entity.status,
    };
  }

  static toSubCategoryListItemDto(entity: SubCategoryListItemEntity): SubCategoryListItemDto {
    return {
      id: entity.id,
      name: entity.name,
      categoryId: entity.categoryId,
      categoryName: entity.categoryName,
      status: entity.status,
      updatedAt: entity.updatedAt,
    };
  }

  static toPaginatedSubCategoryDto(entity: PaginatedSubCategoryEntity): PaginatedSubCategoryDto {
    return {
      items: entity.items.map(CategoryDtoMapper.toSubCategoryListItemDto),
      total: entity.total,
      page: entity.page,
      limit: entity.limit,
      totalPages: entity.totalPages,
    };
  }
}
