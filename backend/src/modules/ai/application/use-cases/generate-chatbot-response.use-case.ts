import type { IUseCase } from "../../../../shared/application/base.usecase.js";
import type { IAiConversationRepository } from "../../domain/repositories/ai-conversation.repository.js";
import type { GenerateChatbotResponseDto } from "../dto/generate-chatbot-response.dto.js";
import type { IAiProvider } from "../interfaces/ai-provider.interface.js";
import { DEALIO_ASSISTANT_PROMPT } from "../prompts/chatbot/dealio-assistant.prompt.js";

export class GenerateChatbotResponseUseCase implements IUseCase<GenerateChatbotResponseDto, string> {
  constructor(
    private readonly aiProvider: IAiProvider,
    private readonly aiConversationRepository: IAiConversationRepository
  ) {}

  execute = async ({ userId, message }: GenerateChatbotResponseDto): Promise<string> => {

    const conversation = await this.aiConversationRepository.upsertConversation(userId);
    
    await this.aiConversationRepository.saveMessage(conversation.id, "USER", message);

    const reply = await this.aiProvider.generateResponse(message, DEALIO_ASSISTANT_PROMPT);

    await this.aiConversationRepository.saveMessage(conversation.id, "AI_ASSISTANT", reply);

    return reply;
  };
}
