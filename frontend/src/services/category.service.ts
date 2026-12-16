import axiosInstance from "../app/lib/axios";
import { API_ROUTES } from "../constants/api-routes.constants";
import type { ActiveCategoriesResponse } from "../types/category.types";

export const getActiveCategoriesWithSubcategories = async (): Promise<ActiveCategoriesResponse> => {
    const response = await axiosInstance.get<ActiveCategoriesResponse>(API_ROUTES.CATEGORIES.ACTIVE);
    return response.data;
};