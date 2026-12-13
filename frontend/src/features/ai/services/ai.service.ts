import axiosInstance from "../../../app/lib/axios";
import type { ApiResponse } from "../../../types/notification.types";
import type { GenerateAiResponse, GetAiMessagesResponse } from "../types/ai.types";

export const generateAiResponse = async (payload: GenerateAiResponse): Promise<string> => {
    const response = await axiosInstance.post<ApiResponse<string>>("/ai/chat", payload, {
        timeout: 60000,
    });
    return response.data.data;
};

export const getAiMessages = async (cursor?: string, limit = 20): Promise<GetAiMessagesResponse> => {
    const response = await axiosInstance.get<ApiResponse<GetAiMessagesResponse>>("/ai/messages", {
        params: { cursor, limit },
    });
    return response.data.data;
};