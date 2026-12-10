import type { Request, Response, NextFunction } from "express";
import { sendResponse } from "../../../../shared/presentation/api-response.js";
import type { GenerateChatbotResponseDto } from "../../application/dto/generate-chatbot-response.dto.js";
import type { GenerateChatbotResponseUseCase } from "../../application/use-cases/generate-chatbot-response.use-case.js";

export class AiController {
    constructor(
        private readonly generateChatbotResponseUseCase: GenerateChatbotResponseUseCase
    ) {}

    generateChatbotResponse = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const input = req.body as GenerateChatbotResponseDto;

            const result = await this.generateChatbotResponseUseCase.execute(input);

            sendResponse(res, "AI response generated successfully", result);
        } catch (error) {
            next(error);
        }
    };
}