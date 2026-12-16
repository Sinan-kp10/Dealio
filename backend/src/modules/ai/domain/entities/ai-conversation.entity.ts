export type AiMessageRole = "USER" | "AI_ASSISTANT";

export interface AiMessageItemEntity {
  id: string;
  role: AiMessageRole;
  content: string;
  createdAt: Date;
}

export interface GetAiMessagesEntity {
  messages: AiMessageItemEntity[];
  nextCursor: string | null;
  hasMore: boolean;
}
