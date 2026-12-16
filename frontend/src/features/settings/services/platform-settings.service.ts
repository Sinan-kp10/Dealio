import axiosInstance from "../../../app/lib/axios";
import { API_ROUTES } from "../../../constants/api-routes.constants";
import type { ApiResponse } from "../../../types/notification.types";
import type { PlatformSettings, UpdatePlatformSettingsPayload } from "../types/platform-settings.types";

export const getAdminPlatformSettings = async (): Promise<PlatformSettings> => {
    const response = await axiosInstance.get<ApiResponse<PlatformSettings>>(API_ROUTES.SETTINGS.ADMIN);
    return response.data.data;
};

export const updateAdminPlatformSettings = async (payload: UpdatePlatformSettingsPayload): Promise<PlatformSettings> => {
    const response = await axiosInstance.patch<ApiResponse<PlatformSettings>>(API_ROUTES.SETTINGS.ADMIN, payload);
    return response.data.data;
};

export const getPublicCommissionRate = async (): Promise<{ commissionRate: number }> => {
    const response = await axiosInstance.get<ApiResponse<{ commissionRate: number }>>(API_ROUTES.SETTINGS.COMMISSION_RATE);
    return response.data.data;
};
