import { IBaseRepository } from "../../../../shared/domian/base.repository";
import type {
  CategoryStatus,
  PaginatedSubCategoryEntity,
  SubCategoryEntity,
  SubCategoryListFiltersData,
  UpdatedSubCategoryFieldsData,
} from "../entities/category.entity";

export interface ISubCategoryRepository extends IBaseRepository<SubCategoryEntity> {
  findByName(name: string): Promise<SubCategoryEntity | null>;
  createSubCategory(name: string, id: string, status: CategoryStatus): Promise<SubCategoryEntity>;
  findSubCategories(filters: SubCategoryListFiltersData): Promise<PaginatedSubCategoryEntity>;
  updateSubCategory(id: string, data: UpdatedSubCategoryFieldsData): Promise<SubCategoryEntity>;
}
