import type { IAiProvider } from "../../../application/interfaces/ai-provider.interface.js";
import { BadGatewayError } from "../../../../../shared/errors/app-error.js";
import { isRetryableProviderError } from "../../utils/is-retryable-provider-error.js";
import { groqClient } from "./groq.client.js";

const MAX_COMPLETION_TOKENS = 512;

const GROQ_MODELS = [
    "openai/gpt-oss-20b",
    "openai/gpt-oss-120b",
    "qwen/qwen3.8-27b",
] as const;

export class GroqService implements IAiProvider {
    async generateResponse(message: string, systemInstruction: string): Promise<string> {
        for (const model of GROQ_MODELS) {
            try {
                const response = await groqClient.chat.completions.create({
                    model,
                    messages: [
                        { role: "system", content: systemInstruction },
                        { role: "user", content: message },
                    ],
                    max_completion_tokens: MAX_COMPLETION_TOKENS,
                });

                const generatedText = response.choices[0]?.message.content?.trim();

                if (!generatedText) {
                    throw new BadGatewayError("Groq returned an empty response.");
                }

                return generatedText;
            } catch (error) {
                if (!isRetryableProviderError(error)) {
                    throw error;
                }
            }
        }

        throw new BadGatewayError("All Groq models are currently unavailable.");
    }
}
