import axiosInstance from "../app/lib/axios";
import { API_ROUTES } from "../constants/api-routes.constants";
import type { MaintenanceStatus } from "../features/settings/types/platform-settings.types";
import type { ApiResponse } from "../types/notification.types";

export const getMaintenanceStatus = async (): Promise<MaintenanceStatus> => {
    const response = await axiosInstance.get<ApiResponse<MaintenanceStatus>>(API_ROUTES.MAINTENANCE.STATUS);
    return response.data.data;
};