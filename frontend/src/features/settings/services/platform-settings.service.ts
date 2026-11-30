import axiosInstance from "../../../app/lib/axios";
import type { ApiResponse } from "../../../types/notification.types";
import type {MaintenanceStatus,UpdateMaintenancePayload,} from "../types/platform-settings.types";

export const getAdminMaintenanceSettings = async (): Promise<MaintenanceStatus> => {
    const response = await axiosInstance.get<ApiResponse<MaintenanceStatus>>(
        "/admin/settings/maintenance"
    );
    return response.data.data;
};

export const updateAdminMaintenanceSettings = async (payload: UpdateMaintenancePayload): Promise<MaintenanceStatus> => {
    const response = await axiosInstance.patch<ApiResponse<MaintenanceStatus>>("/admin/settings/maintenance", payload);
    return response.data.data;
};
