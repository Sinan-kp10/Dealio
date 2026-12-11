import {ConflictError, ForbiddenError,NotFoundError,} from "../../../../shared/errors/app-error.js";
import type { AiKnowledgeRole } from "../../domain/entities/ai-knowledge.entity.js";
import type { AiToolExecutionContext } from "../interfaces/ai-tool-execution-context.interface.js";
import type {AiToolDefinition,IAiTool,} from "../interfaces/ai-tool.interface.js";

export class AiToolRegistry {
    private readonly tools = new Map<string, IAiTool>();

    register(tool: IAiTool): void {
        const toolName = tool.definition.name;

        if (this.tools.has(toolName)) {
            throw new ConflictError(`AI tool "${toolName}" is already registered.`);
        }

        this.tools.set(toolName, tool);
    }

    getAvailableTools(role: AiKnowledgeRole): AiToolDefinition[] {
        return Array.from(this.tools.values()).filter((tool) => tool.allowedRoles.includes(role)).map((tool) => tool.definition);
    }

    execute(toolName: string,args: Record<string, unknown>,context: AiToolExecutionContext): Promise<unknown> {
        const tool = this.tools.get(toolName);

        if (!tool) {
            throw new NotFoundError(`AI tool "${toolName}" was not found.`);
        }

        if (!tool.allowedRoles.includes(context.role)) {
            throw new ForbiddenError("You are not allowed to use this AI tool.",);
        }

        return tool.execute(args, context);
    }
}
