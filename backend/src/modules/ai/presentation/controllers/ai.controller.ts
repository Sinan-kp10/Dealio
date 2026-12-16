import type { Request, Response, NextFunction } from "express";
import type { IUseCase } from "../../../../shared/application/base.usecase.js";
import { sendResponse } from "../../../../shared/presentation/api-response.js";
import type { GenerateChatbotResponseDto } from "../../application/dto/generate-chatbot-response.dto.js";
import type {GetAiMessagesRequestDto,GetAiMessagesResponseDto} from "../../application/dto/ai-conversation.dto.js";
import { AiKnowledgeRole } from "../../domain/entities/ai-knowledge.entity.js";

export class AiController {
    constructor(
        private readonly generateChatbotResponseUseCase: IUseCase<GenerateChatbotResponseDto, string>,
        private readonly getAiMessagesUseCase: IUseCase<GetAiMessagesRequestDto, GetAiMessagesResponseDto>
    ) {}

    generateChatbotResponse = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const {userId, role} = req.auth!
            const { message } = req.body as { message: string };
            const result = await this.generateChatbotResponseUseCase.execute({
                userId,
                message,
                role : role as AiKnowledgeRole,
            });

            sendResponse(res, "AI response generated successfully", result);
        } catch (error) {
            next(error);
        }
    };

    getMessages = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const cursor = typeof req.query.cursor === "string" ? req.query.cursor : undefined;
            const limit = typeof req.query.limit === "string" ? Number(req.query.limit) : undefined;

            const result = await this.getAiMessagesUseCase.execute({
                userId: req.auth!.userId,
                cursor,
                limit,
            });

            sendResponse(res, "AI messages fetched successfully", result);
        } catch (error) {
            next(error);
        }
    };
}