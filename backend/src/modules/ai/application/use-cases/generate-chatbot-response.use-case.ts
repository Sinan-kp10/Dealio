import type { IUseCase } from "../../../../shared/application/base.usecase.js";
import type { IAiConversationRepository } from "../../domain/repositories/ai-conversation.repository.js";
import type { GenerateChatbotResponseDto } from "../dto/generate-chatbot-response.dto.js";
import type { IAiProvider } from "../interfaces/ai-provider.interface.js";
import { DEALIO_ASSISTANT_PROMPT } from "../prompts/chatbot/dealio-assistant.prompt.js";
import { SearchAiKnowledgeUseCase } from "./search-ai-knowledge.use-case.js";

export class GenerateChatbotResponseUseCase implements IUseCase<GenerateChatbotResponseDto, string> {
  constructor(
    private readonly aiProvider: IAiProvider,
    private readonly aiConversationRepository: IAiConversationRepository,
    private readonly searchAiKnowledgeUseCase: SearchAiKnowledgeUseCase,
  ) {}

  execute = async ({role, userId, message }: GenerateChatbotResponseDto): Promise<string> => {

    const conversation = await this.aiConversationRepository.upsertConversation(userId);
    
    await this.aiConversationRepository.saveMessage(conversation.id, "USER", message);

    const KnowledgeChunks = await this.searchAiKnowledgeUseCase.execute(message,role)

    const knowledgeContext = KnowledgeChunks.map((chunk)=> chunk.content).join("\n\n")

    const prompt = `${DEALIO_ASSISTANT_PROMPT}
    AUTHENTICATED USER ROLE:${role}
    RELEVANT KNOWLEDGE: ${knowledgeContext || "No relevant knowledge was found."}
    Answer using only the relevant knowledge and the user's role.`;

    const reply = await this.aiProvider.generateResponse(message, prompt);

    await this.aiConversationRepository.saveMessage(conversation.id, "AI_ASSISTANT", reply);

    return reply;
  };
}
