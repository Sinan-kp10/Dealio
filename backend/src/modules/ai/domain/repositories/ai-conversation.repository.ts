import type { AiMessageRole, GetAiMessagesResponseDto } from "../../application/dto/ai-conversation.dto.js";

export interface IAiConversationRepository {
  findConversationByUserId(userId: string): Promise<{ id: string } | null>;
  createConversation(userId: string): Promise<{ id: string }>;
  saveMessage(conversationId: string, role: AiMessageRole, content: string): Promise<void>;
  getMessages(conversationId: string, cursor?: string, limit?: number): Promise<GetAiMessagesResponseDto>;
}
