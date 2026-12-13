import type { IUseCase } from "../../../../shared/application/base.usecase.js";
import type { IAiConversationRepository } from "../../domain/repositories/ai-conversation.repository.js";
import type { GetAiMessagesRequestDto, GetAiMessagesResponseDto } from "../dto/ai-conversation.dto.js";

export class GetAiMessagesUseCase implements IUseCase<GetAiMessagesRequestDto, GetAiMessagesResponseDto> {
  constructor(private readonly aiConversationRepository: IAiConversationRepository) {}

  execute = async ({ userId, cursor, limit }: GetAiMessagesRequestDto): Promise<GetAiMessagesResponseDto> => {
    const conversation = await this.aiConversationRepository.findConversationByUserId(userId);
    if (!conversation) {
      return { messages: [], nextCursor: null, hasMore: false };
    }

    return this.aiConversationRepository.getMessages(conversation.id, cursor, limit);
  };
}
