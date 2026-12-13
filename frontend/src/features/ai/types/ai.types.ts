export interface GenerateAiResponse {
    message: string;
}

export type AiMessageRole = "USER" | "AI_ASSISTANT";

export interface AiMessageItem {
    id: string;
    role: AiMessageRole;
    content: string;
    createdAt: string;
}

export interface GetAiMessagesResponse {
    messages: AiMessageItem[];
    nextCursor: string | null;
    hasMore: boolean;
}
