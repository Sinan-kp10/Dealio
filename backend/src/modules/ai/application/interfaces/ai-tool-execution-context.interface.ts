import type { AiKnowledgeRole } from "../../domain/entities/ai-knowledge.entity.js";

export interface AiToolExecutionContext {
    userId: string;
    role: AiKnowledgeRole;
}
