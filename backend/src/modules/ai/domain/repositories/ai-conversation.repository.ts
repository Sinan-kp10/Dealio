import type {AiMessageRole,GetAiMessagesEntity} from "../entities/ai-conversation.entity.js";

export interface IAiConversationRepository {
  findConversationByUserId(userId: string): Promise<{ id: string } | null>;
  upsertConversation(userId: string): Promise<{ id: string }>;
  saveMessage(conversationId: string, role: AiMessageRole, content: string): Promise<void>;
  getMessages(conversationId: string, cursor?: string, limit?: number): Promise<GetAiMessagesEntity>;
}
