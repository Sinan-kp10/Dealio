import { AiKnowledgeRole } from "../../domain/entities/ai-knowledge.entity";

export interface GenerateChatbotResponseDto {
    userId: string;
    message: string;
    role : AiKnowledgeRole
}