import type { IAiProvider } from "../../../application/interfaces/ai-provider.interface";
import { BadGatewayError } from "../../../../../shared/errors/app-error";
import { isModelNotFoundError, isRateLimitError, isTransientProviderError } from "../../utils/is-retryable-provider-error";
import { groqClient } from "./groq.client";

const MAX_COMPLETION_TOKENS = 512;

const GROQ_MODELS = [
    { name: "openai/gpt-oss-20b", reasoningEffort: "low" },
    { name: "openai/gpt-oss-120b", reasoningEffort: "low" },
    { name: "qwen/qwen3.8-27b", reasoningEffort: "none" },
] as const;

export class GroqService implements IAiProvider {
    async generateResponse(message: string, systemInstruction: string): Promise<string> {
        for (const model of GROQ_MODELS) {
            try {
                const response = await groqClient.chat.completions.create({
                    model: model.name,
                    messages: [
                        { role: "system", content: systemInstruction },
                        { role: "user", content: message },
                    ],
                    max_completion_tokens: MAX_COMPLETION_TOKENS,
                    reasoning_effort: model.reasoningEffort,
                    include_reasoning: false,
                });

                const generatedText = response.choices[0]?.message.content?.trim();

                if (!generatedText) {
                    throw new BadGatewayError("Groq returned an empty response.");
                }

                return generatedText;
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
}
