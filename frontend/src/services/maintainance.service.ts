import axiosInstance from "../app/lib/axios";
import type { MaintenanceStatus } from "../features/settings/types/platform-settings.types";
import type { ApiResponse } from "../types/notification.types";

export const getMaintenanceStatus = async (): Promise<MaintenanceStatus> => {
    const response = await axiosInstance.get<ApiResponse<MaintenanceStatus>>("/maintenance/status");
    return response.data.data;
};