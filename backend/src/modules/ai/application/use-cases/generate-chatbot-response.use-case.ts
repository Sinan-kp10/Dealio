import type { IUseCase } from "../../../../shared/application/base.usecase.js";
import type { GenerateChatbotResponseDto } from "../dto/generate-chatbot-response.dto.js";
import type { IAiProvider } from "../interfaces/ai-provider.interface.js";
import { DEALIO_ASSISTANT_PROMPT } from "../prompts/chatbot/dealio-assistant.prompt.js";

export class GenerateChatbotResponseUseCase implements IUseCase<GenerateChatbotResponseDto, string> {
    constructor(private readonly aiProvider: IAiProvider) {}
    
    execute = async ({ message }: GenerateChatbotResponseDto): Promise<string> => {
        return this.aiProvider.generateResponse(message,DEALIO_ASSISTANT_PROMPT);
    };

}