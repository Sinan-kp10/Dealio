import type {
  ChatListItemEntity,
  MessageEntity,
  PaginatedChatsEntity,
  PaginatedMessagesEntity,
} from "../../domain/entities/chat.entity.js";
import type { ChatListItemDto, PaginatedChatsDto } from "../dto/chat.dto.js";
import type { MessageDto, PaginatedMessagesDto } from "../dto/message.dto.js";

export class ChatDtoMapper {
  static toChatListItemDto(entity: ChatListItemEntity): ChatListItemDto {
    return {
      id: entity.id,
      participantUserId: entity.participantUserId,
      name: entity.name,
      avatarUrl: entity.avatarUrl,
      lastMessageText: entity.lastMessageText,
      lastMessageAt: entity.lastMessageAt,
      unreadCount: entity.unreadCount,
    };
  }

  static toPaginatedChatsDto(entity: PaginatedChatsEntity): PaginatedChatsDto {
    return {
      items: entity.items.map(ChatDtoMapper.toChatListItemDto),
      nextCursor: entity.nextCursor,
      hasMore: entity.hasMore,
      totalUnreadChats: entity.totalUnreadChats,
    };
  }

  static toMessageDto(entity: MessageEntity): MessageDto {
    return {
      id: entity.id,
      chatId: entity.chatId,
      senderId: entity.senderId,
      senderRole: entity.senderRole,
      type: entity.type,
      content: entity.content,
      mediaUrl: entity.mediaUrl,
      isRead: entity.isRead,
      readAt: entity.readAt,
      createdAt: entity.createdAt,
    };
  }

  static toPaginatedMessagesDto(entity: PaginatedMessagesEntity): PaginatedMessagesDto {
    return {
      items: entity.items.map(ChatDtoMapper.toMessageDto),
      nextCursor: entity.nextCursor,
      hasMore: entity.hasMore,
    };
  }
}
