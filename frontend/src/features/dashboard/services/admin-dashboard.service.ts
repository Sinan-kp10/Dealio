import axiosInstance from "../../../app/lib/axios";
import type { ApiResponse } from "../../../types/notification.types";
import type { AdminDashboardResponse } from "../types/admin-dashboard.types";

export const getAdminDashboard = async (year?: number): Promise<AdminDashboardResponse> => {
    const response = await axiosInstance.get<ApiResponse<AdminDashboardResponse>>("/admin/dashboard",{ params: year ? { year } : undefined });
    return response.data.data;
};
