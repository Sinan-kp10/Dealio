import { IBaseRepository } from "../../../../shared/domian/base.repository.js";
import type {
  ChatAccessEntity,
  ChatFiltersData,
  ChatListItemEntity,
  MessageEntity,
  PaginatedChatsEntity,
  PaginatedMessagesEntity,
  SendMessageData,
} from "../entities/chat.entity.js";

export interface IChatRepository extends IBaseRepository<ChatAccessEntity | null> {
  findEnterpriseIdByUserId(userId: string): Promise<string | null>;
  findUserIdByEnterpriseId(enterpriseId: string): Promise<string | null>;
  getChats(filters: ChatFiltersData): Promise<PaginatedChatsEntity>;
  hasSharedQuotation(customerId: string, enterpriseId: string): Promise<boolean>;
  findChatByParticipants(customerId: string, enterpriseId: string, role: string): Promise<ChatListItemEntity | null>;
  createChat(customerId: string, enterpriseId: string, role: string): Promise<ChatListItemEntity>;
  getMessages(chatId: string, cursor?: string): Promise<PaginatedMessagesEntity>;
  sendMessage(data: SendMessageData): Promise<MessageEntity>;
  markChatAsRead(chatId: string, readerRole: "CUSTOMER" | "ENTERPRISE"): Promise<void>;
}
