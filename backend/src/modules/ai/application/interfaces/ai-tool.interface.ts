import type { AiKnowledgeRole } from "../../domain/entities/ai-knowledge.entity.js";
import type { AiToolExecutionContext } from "./ai-tool-execution-context.interface.js";

export interface AiToolDefinition {
    name: string;
    description: string;
    parameters: Record<string, unknown>;
}

export interface IAiTool {
    definition: AiToolDefinition;
    allowedRoles: readonly AiKnowledgeRole[];

    execute( args: Record<string, unknown>,context: AiToolExecutionContext): Promise<unknown>;
}
