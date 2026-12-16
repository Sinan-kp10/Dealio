import axiosInstance from "../../../app/lib/axios";
import { API_ROUTES } from "../../../constants/api-routes.constants";
import type { CategoryListParams, CategoryListResponse } from "../types/category.types";
import type { CreateCategoryInput, CreateCategoryResponse } from "../types/create-category.types";
import type { CreateSubCategoryInput, CreateSubCategoryResponse, SubCategoryListParams, SubCategoryListResponse, UpdateSubCategoryInput, UpdateSubCategoryResponse } from "../types/sub-category";
import type { UpdateCategoryInput, UpdateCategoryResponse } from "../types/update-category.types";

export const getCategories = async (params : CategoryListParams) : Promise<CategoryListResponse> => {
    const response = await axiosInstance.get<CategoryListResponse>(API_ROUTES.CATEGORIES.ADMIN_CATEGORIES, {params})
    return response.data
}

export const createCategory = async (payload : CreateCategoryInput ) : Promise<CreateCategoryResponse> => {
    const response = await axiosInstance.post<CreateCategoryResponse>(API_ROUTES.CATEGORIES.ADMIN_CATEGORIES, payload)
    return response.data
}

export const updateCategory = async (id: string, payload: UpdateCategoryInput): Promise<UpdateCategoryResponse> => {
    const response = await axiosInstance.patch<UpdateCategoryResponse>(API_ROUTES.CATEGORIES.ADMIN_CATEGORY_BY_ID(id), payload)
    return response.data
}

export const getSubCategories = async (params : SubCategoryListParams) : Promise<SubCategoryListResponse> => {
    const response = await axiosInstance.get<SubCategoryListResponse>(API_ROUTES.CATEGORIES.ADMIN_SUBCATEGORIES, {params})
    return response.data
}

export const createSubCategory = async(payload : CreateSubCategoryInput) : Promise<CreateSubCategoryResponse> => {
    const response = await axiosInstance.post<CreateSubCategoryResponse>(API_ROUTES.CATEGORIES.ADMIN_SUBCATEGORIES,payload)
    return response.data
}

export const updateSubCategory = async (id: string, payload: UpdateSubCategoryInput): Promise<UpdateSubCategoryResponse> => {
    const response = await axiosInstance.patch<UpdateSubCategoryResponse>(API_ROUTES.CATEGORIES.ADMIN_SUBCATEGORY_BY_ID(id), payload)
    return response.data
}
