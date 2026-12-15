export type ChatFilterTab = "all" | "unread";
export type MessageSenderRole = "CUSTOMER" | "ENTERPRISE";
export type MessageType = "TEXT" | "IMAGE" | "CALL";

export interface ChatAccessEntity {
  id: string;
  customerId: string;
  enterpriseId: string;
}

export interface ChatFiltersData {
  userId: string;
  role: string;
  filter: ChatFilterTab;
  search?: string;
  cursor?: string;
}

export interface ChatListItemEntity {
  id: string;
  participantUserId: string | null;
  name: string;
  avatarUrl: string | null;
  lastMessageText: string | null;
  lastMessageAt: Date | null;
  unreadCount: number;
}

export interface PaginatedChatsEntity {
  items: ChatListItemEntity[];
  nextCursor: string | null;
  hasMore: boolean;
  totalUnreadChats: number;
}

export interface SendMessageData {
  chatId: string;
  senderId: string;
  senderRole: MessageSenderRole;
  type: MessageType;
  content?: string | null;
  mediaKey?: string | null;
  lastMessagePreview: string;
}

export interface MessageEntity {
  id: string;
  chatId: string;
  senderId: string;
  senderRole: MessageSenderRole;
  type: MessageType;
  content: string | null;
  mediaUrl: string | null;
  isRead: boolean;
  readAt: Date | null;
  createdAt: Date;
}

export interface PaginatedMessagesEntity {
  items: MessageEntity[];
  nextCursor: string | null;
  hasMore: boolean;
}
