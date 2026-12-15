import { prisma } from "../../../../infrastructure/database/prisma/prisma-client";
import type {AiMessageRole,GetAiMessagesEntity} from "../../domain/entities/ai-conversation.entity.js";
import type { IAiConversationRepository } from "../../domain/repositories/ai-conversation.repository.js";

export class PrismaAiConversationRepository implements IAiConversationRepository {
  findConversationByUserId = async (userId: string): Promise<{ id: string } | null> =>{
    return await prisma.ai_conversations.findUnique({
      where: { user_id: userId },
      select: { id: true },
    });
  }

  upsertConversation = async (userId: string): Promise<{ id: string }> =>{
    return await prisma.ai_conversations.upsert({
      where: { user_id: userId },
      update: {},
      create: { user_id: userId },
      select: { id: true },
    });
  }

  saveMessage = async(conversationId: string, role: AiMessageRole, content: string): Promise<void> =>{
    await prisma.ai_messages.create({
      data: {
        conversation_id: conversationId,
        role,
        content,
      },
    });
  }

  getMessages = async(conversationId: string, cursor?: string, limit = 20): Promise<GetAiMessagesEntity> =>{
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
