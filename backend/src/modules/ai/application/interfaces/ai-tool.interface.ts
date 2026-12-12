import type { AiKnowledgeRole } from "../../domain/entities/ai-knowledge.entity.js";
import type { AiToolExecutionContext } from "./ai-tool-execution-context.interface.js";

export interface AiToolDefinition {
    name: string;
    description: string;
}

export interface IAiTool {
    definition: AiToolDefinition;
    allowedRoles: readonly AiKnowledgeRole[];

    execute(context: AiToolExecutionContext): Promise<unknown>;
}
