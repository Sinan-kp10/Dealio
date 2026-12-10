import { prisma } from "../../../../infrastructure/database/prisma/prisma-client";
import type { AiMessageRole, GetAiMessagesResponseDto } from "../../application/dto/ai-conversation.dto.js";
import type { IAiConversationRepository } from "../../domain/repositories/ai-conversation.repository.js";

export class PrismaAiConversationRepository implements IAiConversationRepository {
  async findConversationByUserId(userId: string): Promise<{ id: string } | null> {
    return prisma.ai_conversations.findUnique({
      where: { user_id: userId },
      select: { id: true },
    });
  }

  async upsertConversation(userId: string): Promise<{ id: string }> {
    return prisma.ai_conversations.upsert({
      where: { user_id: userId },
      update: {},
      create: { user_id: userId },
      select: { id: true },
    });
  }

  async saveMessage(conversationId: string, role: AiMessageRole, content: string): Promise<void> {
    await prisma.ai_messages.create({
      data: {
        conversation_id: conversationId,
        role,
        content,
      },
    });
  }

  async getMessages(conversationId: string, cursor?: string, limit = 20): Promise<GetAiMessagesResponseDto> {
    const rows = await prisma.ai_messages.findMany({
      where: { conversation_id: conversationId },
      orderBy: [{ created_at: "desc" }, { id: "desc" }],
      take: limit + 1,
      ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),
      select: {
        id: true,
        role: true,
        content: true,
        created_at: true,
      },
    });

    const hasMore = rows.length > limit;
    const sliced = hasMore ? rows.slice(0, limit) : rows;
    const nextCursor = hasMore ? sliced[sliced.length - 1].id : null;

    const messages = sliced.reverse().map((row) => ({
      id: row.id,
      role: row.role,
      content: row.content,
      createdAt: row.created_at,
    }));

    return { messages, nextCursor, hasMore };
  }
}
