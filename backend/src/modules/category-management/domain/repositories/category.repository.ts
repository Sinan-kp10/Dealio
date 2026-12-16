import { IBaseRepository } from "../../../../shared/domian/base.repository";
import type {
  ActiveCategoryEntity,
  CategoryEntity,
  CategoryListFiltersData,
  CategoryListItemEntity,
  CategoryStatus,
  PaginatedCategoryEntity,
  UpdatedCategoryFieldsData,
} from "../entities/category.entity";

export interface ICategoryRepository extends IBaseRepository<CategoryListItemEntity> {
  findCategories(filters: CategoryListFiltersData): Promise<PaginatedCategoryEntity>;
  findByName(name: string): Promise<CategoryEntity | null>;
  createCategory(name: string, status: CategoryStatus): Promise<CategoryEntity>;
  updateCategory(id: string, data: UpdatedCategoryFieldsData): Promise<CategoryEntity>;
  findActiveCategoriesWithSubcategories(): Promise<ActiveCategoryEntity[]>;
}
