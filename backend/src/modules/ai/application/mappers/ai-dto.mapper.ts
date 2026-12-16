import type { GetAiMessagesEntity } from "../../domain/entities/ai-conversation.entity.js";
import type { GetAiMessagesResponseDto } from "../dto/ai-conversation.dto.js";

export class AiDtoMapper {
  static toGetAiMessagesDto(entity: GetAiMessagesEntity): GetAiMessagesResponseDto {
    return {
      messages: entity.messages.map((msg) => ({
        id: msg.id,
        role: msg.role,
        content: msg.content,
        createdAt: msg.createdAt,
      })),
      nextCursor: entity.nextCursor,
      hasMore: entity.hasMore,
    };
  }
}
