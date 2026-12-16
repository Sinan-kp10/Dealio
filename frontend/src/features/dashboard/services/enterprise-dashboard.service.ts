import axiosInstance from "../../../app/lib/axios";
import { API_ROUTES } from "../../../constants/api-routes.constants";
import type { ApiResponse } from "../../../types/notification.types";
import type { EnterpriseDashboardResponse } from "../types/enterprise-dashboard.types";

export const getEnterpriseDashboard = async (year?: number): Promise<EnterpriseDashboardResponse> => {
    const response = await axiosInstance.get<ApiResponse<EnterpriseDashboardResponse>>(API_ROUTES.DASHBOARD.ENTERPRISE, { params: year ? { year } : undefined });
    return response.data.data;
};
