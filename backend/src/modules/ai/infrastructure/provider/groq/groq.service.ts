import type { AiProviderMessage, AiProviderResponse, AiProviderTool, IAiProvider } from "../../../application/interfaces/ai-provider.interface";
import { BadGatewayError } from "../../../../../shared/errors/app-error";
import { isModelNotFoundError, isRateLimitError, isTransientProviderError } from "../../utils/is-retryable-provider-error";
import { groqClient } from "./groq.client";
import { toGroqMessages } from "./groq-message.mapper";

const MAX_COMPLETION_TOKENS = 512;

const GROQ_MODELS = [
    { name: "openai/gpt-oss-20b", reasoningEffort: "low" },
    { name: "openai/gpt-oss-120b", reasoningEffort: "low" },
    { name: "qwen/qwen3.8-27b", reasoningEffort: "none" },
] as const;

export class GroqService implements IAiProvider {
    generateResponse= async (message: AiProviderMessage[], systemInstruction: string,tools: AiProviderTool[]): Promise<AiProviderResponse>=> {
        const groqTools = tools.map((tool) => ({
            type: "function" as const,
            function: {
                name: tool.name,
                description: tool.description,
                parameters: tool.parameters,
            },
        }));
        for (const model of GROQ_MODELS) {
            try {
                const response = await groqClient.chat.completions.create({
                    model: model.name,
                    messages: [
                        { role: "system", content: systemInstruction },
                        ...toGroqMessages(message)
                    ],
                    ...(groqTools.length > 0 && {
                        tools: groqTools,
                        tool_choice: "auto" as const,
                    }),
                    max_completion_tokens: MAX_COMPLETION_TOKENS,
                    reasoning_effort: model.reasoningEffort,
                    include_reasoning: false,
                });

                const assistantMessage = response.choices[0]?.message;

                const toolCalls = (assistantMessage?.tool_calls ?? []).map(
                    (toolCall) => ({
                        id: toolCall.id,
                        name: toolCall.function.name,
                        arguments: this.parseToolArguments(
                            toolCall.function.arguments,
                        ),
                    }),
                );

                const generatedText = assistantMessage?.content?.trim();

                if (!generatedText && toolCalls.length === 0) {
                    throw new BadGatewayError("Groq returned an empty response.");
                }

                return {
                    text: generatedText || undefined,
                    toolCalls,
                };
                
            } catch (error) {
                // Try the next model if this model is unavailable or rate-limited.
                if (isModelNotFoundError(error) || isRateLimitError(error)) continue;

                // Stop Groq attempts if the provider has a temporary failure.
                if (isTransientProviderError(error)) {
                    throw new BadGatewayError("Groq is temporarily unavailable.");
                }

                throw error;
            }
        }

        throw new BadGatewayError("All Groq models are currently unavailable.");
    }

    private parseToolArguments(argumentsString: string): Record<string, unknown> {
        try {
            const parsed: unknown = JSON.parse(argumentsString);

            if (
                typeof parsed !== "object" ||
                parsed === null ||
                Array.isArray(parsed)
            ) {
                throw new BadGatewayError("Tool arguments must be an object.");
            }

            return parsed as Record<string, unknown>;
        } catch {
            throw new BadGatewayError("Groq returned invalid tool arguments.");
        }
    }
}
