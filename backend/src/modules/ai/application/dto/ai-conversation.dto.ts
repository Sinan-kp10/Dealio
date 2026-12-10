export type AiMessageRole = "USER" | "AI_ASSISTANT";

export interface AiMessageItemDto {
  id: string;
  role: AiMessageRole;
  content: string;
  createdAt: Date;
}

export interface GetAiMessagesRequestDto {
  userId: string;
  cursor?: string;
  limit?: number;
}

export interface GetAiMessagesResponseDto {
  messages: AiMessageItemDto[];
  nextCursor: string | null;
  hasMore: boolean;
}
