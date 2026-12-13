import axiosInstance from "../../../app/lib/axios";
import type { ApiResponse } from "../../../types/notification.types";
import type { PlatformSettings, UpdatePlatformSettingsPayload } from "../types/platform-settings.types";

export const getAdminPlatformSettings = async (): Promise<PlatformSettings> => {
    const response = await axiosInstance.get<ApiResponse<PlatformSettings>>("/admin/settings");
    return response.data.data;
};

export const updateAdminPlatformSettings = async (payload: UpdatePlatformSettingsPayload): Promise<PlatformSettings> => {
    const response = await axiosInstance.patch<ApiResponse<PlatformSettings>>("/admin/settings", payload);
    return response.data.data;
};

export const getPublicCommissionRate = async (): Promise<{ commissionRate: number }> => {
    const response = await axiosInstance.get<ApiResponse<{ commissionRate: number }>>("/platform-settings/commission-rate");
    return response.data.data;
};
