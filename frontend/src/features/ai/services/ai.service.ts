import axiosInstance from "../../../app/lib/axios";
import { API_ROUTES } from "../../../constants/api-routes.constants";
import type { ApiResponse } from "../../../types/notification.types";
import type { GenerateAiResponse, GetAiMessagesResponse } from "../types/ai.types";

export const generateAiResponse = async (payload: GenerateAiResponse): Promise<string> => {
    const response = await axiosInstance.post<ApiResponse<string>>(API_ROUTES.AI.CHAT, payload, {
        timeout: 60000,
    });
    return response.data.data;
};

export const getAiMessages = async (cursor?: string, limit = 20): Promise<GetAiMessagesResponse> => {
    const response = await axiosInstance.get<ApiResponse<GetAiMessagesResponse>>(API_ROUTES.AI.MESSAGES, {
        params: { cursor, limit },
    });
    return response.data.data;
};