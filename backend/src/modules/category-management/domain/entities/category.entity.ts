export type CategoryStatus = "ACTIVE" | "INACTIVE";

export interface CategoryEntity {
  id: string;
  name: string;
  status: CategoryStatus;
  createdAt?: Date;
}

export interface CategoryListItemEntity {
  id: string;
  name: string;
  status: CategoryStatus;
  subcategoriesCount: number;
  updatedAt: Date;
}

export interface CategoryListFiltersData {
  search?: string;
  status?: CategoryStatus;
  page: number;
  limit: number;
}

export interface PaginatedCategoryEntity {
  items: CategoryListItemEntity[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface UpdatedCategoryFieldsData {
  name?: string;
  status?: CategoryStatus;
}

export interface ActiveCategoryEntity {
  id: string;
  name: string;
  subcategories: {
    id: string;
    name: string;
  }[];
}

export interface SubCategoryEntity {
  id: string;
  name: string;
  categoryId: string;
  status: CategoryStatus;
  createdAt?: Date;
}

export interface SubCategoryListFiltersData {
  categoryId?: string;
  search?: string;
  status?: CategoryStatus;
  page: number;
  limit: number;
}

export interface SubCategoryListItemEntity {
  id: string;
  name: string;
  categoryId: string;
  categoryName: string;
  status: CategoryStatus;
  updatedAt: Date;
}

export interface PaginatedSubCategoryEntity {
  items: SubCategoryListItemEntity[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

export interface UpdatedSubCategoryFieldsData {
  categoryId?: string;
  subCategoryName?: string;
  status?: CategoryStatus;
}
