import { ThinkingLevel } from "@google/genai";
import type { IAiProvider } from "../../../application/interfaces/ai-provider.interface.js";
import { BadGatewayError } from "../../../../../shared/errors/app-error.js";
import { isModelNotFoundError, isTransientProviderError } from "../../utils/is-retryable-provider-error";
import { geminiClient } from "./gemini.client";

const MAX_OUTPUT_TOKENS = 512;

const GEMINI_MODELS = [
    { name: "gemini-3.8-flash", thinkingLevel: ThinkingLevel.LOW },
    { name: "gemini-3.6-flash", thinkingLevel: ThinkingLevel.MINIMAL },
    { name: "gemini-3.5-flash-lite", thinkingLevel: ThinkingLevel.MINIMAL },
    { name: "gemini-3.5-flash", thinkingLevel: ThinkingLevel.MINIMAL },
] as const;

export class GeminiService implements IAiProvider {
    async generateResponse(message: string, systemInstruction: string): Promise<string> {
        for (const model of GEMINI_MODELS) {
            try {
                const response = await geminiClient.models.generateContent({
                    model: model.name,
                    contents: message,
                    config: {
                        systemInstruction,
                        maxOutputTokens: MAX_OUTPUT_TOKENS,
                        thinkingConfig: { thinkingLevel: model.thinkingLevel },
                    },
                });

                const generatedText = response.text?.trim();

                if (!generatedText) {
                    throw new BadGatewayError("Gemini returned an empty response.");
                }

                return generatedText;
            } catch (error) {
                if (isModelNotFoundError(error)) continue;

                if (isTransientProviderError(error)) {
                    throw new BadGatewayError("Gemini is temporarily unavailable.");
                }

                throw error;
            }
        }

        throw new BadGatewayError("All Gemini models are currently unavailable.");
    }
}
