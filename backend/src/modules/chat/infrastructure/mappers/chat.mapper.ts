import { Prisma } from "../../../../../generated/prisma/client.js";
import type { ChatListItemEntity } from "../../domain/entities/chat.entity.js";

export const chatListSelect = {
  id: true,
  last_message_text: true,
  last_message_at: true,
  customer_unread_count: true,
  enterprise_unread_count: true,
  customer: {
    select: {
      id: true,
      name: true,
      profile_picture_key: true,
    },
  },
  enterprise: {
    select: {
      enterprise_name: true,
      users: {
        select: {
          id: true,
          profile_picture_key: true,
        },
        take: 1,
      },
    },
  },
} satisfies Prisma.chatsSelect;

export type ChatListRecord = Prisma.chatsGetPayload<{select: typeof chatListSelect}>;

export class ChatMapper {
  static toListItemEntity(record: ChatListRecord, role: string): ChatListItemEntity {
    const isCustomer = role === "CUSTOMER";

    return {
      id: record.id,
      participantUserId: isCustomer? (record.enterprise.users[0]?.id ?? null) : record.customer.id,
      name: isCustomer ? record.enterprise.enterprise_name : record.customer.name,
      avatarUrl: isCustomer ? (record.enterprise.users[0]?.profile_picture_key ?? null) : record.customer.profile_picture_key,
      lastMessageText: record.last_message_text,
      lastMessageAt: record.last_message_at,
      unreadCount: isCustomer ? record.customer_unread_count : record.enterprise_unread_count,
    };
  }
}
