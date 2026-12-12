import { FunctionDeclaration, ThinkingLevel } from "@google/genai";
import type { AiProviderMessage, AiProviderResponse, AiProviderTool, IAiProvider } from "../../../application/interfaces/ai-provider.interface";
import { BadGatewayError } from "../../../../../shared/errors/app-error";
import { isModelNotFoundError, isRateLimitError, isTransientProviderError } from "../../utils/is-retryable-provider-error";
import { geminiClient } from "./gemini.client";
import { toGeminiContents } from "./gemini-message.mapper";

const MAX_OUTPUT_TOKENS = 512;

const GEMINI_MODELS = [
    { name: "gemini-3.8-flash", thinkingLevel: ThinkingLevel.LOW },
    { name: "gemini-3.6-flash", thinkingLevel: ThinkingLevel.MINIMAL },
    { name: "gemini-3.5-flash-lite", thinkingLevel: ThinkingLevel.MINIMAL },
    { name: "gemini-3.5-flash", thinkingLevel: ThinkingLevel.MINIMAL },
] as const;

export class GeminiService implements IAiProvider {
    generateResponse = async(message: AiProviderMessage[], systemInstruction: string, tools: AiProviderTool[],): Promise<AiProviderResponse> =>{
        const functionDeclarations : FunctionDeclaration[] = tools.map((tool)=> ({
            name : tool.name,
            description : tool.description,
            parameters: tool.parameters as FunctionDeclaration["parameters"],
        }))

        for (const model of GEMINI_MODELS) {
            try {
                const response = await geminiClient.models.generateContent({
                    model: model.name,
                    contents: toGeminiContents(message),
                    config: {
                        systemInstruction,
                        maxOutputTokens: MAX_OUTPUT_TOKENS,
                        thinkingConfig: { thinkingLevel: model.thinkingLevel },
                        ...(functionDeclarations.length > 0 && {
                            tools: [{ functionDeclarations }],
                        }),
                    },
                });

                const toolCallParts = response.candidates?.[0]?.content?.parts ?? [];

                const toolCalls = toolCallParts.flatMap((part, index) => {
                    if (!part.functionCall) {
                        return [];
                    }

                    const functionCall = part.functionCall;

                    return [{
                        id: functionCall.id ?? `${functionCall.name}-${index}`,
                        providerId: functionCall.id,
                        providerThoughtSignature: part.thoughtSignature,
                        name: functionCall.name ?? "",
                        arguments: functionCall.args ?? {},
                    }];
                });

                const generatedText = toolCalls.length > 0 ? undefined : response.text?.trim();

                if (!generatedText && toolCalls.length === 0) {
                    throw new BadGatewayError("Gemini returned an empty response.");
                }

                return {
                    text : generatedText || undefined,
                    toolCalls
                }
            } catch (error) {
                // Try the next model if this model is unavailable or rate-limited.
                if (isModelNotFoundError(error) || isRateLimitError(error)) continue;

                // Stop Gemini attempts and allow Groq fallback.
                if (isTransientProviderError(error)) {
                    throw new BadGatewayError("Gemini is temporarily unavailable.");
                }

                throw error;
            }
        }

        throw new BadGatewayError("All Gemini models are currently unavailable.");
    }
}
