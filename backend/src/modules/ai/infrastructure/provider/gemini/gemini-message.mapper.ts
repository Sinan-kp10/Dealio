import { AiProviderMessage } from "../../../application/interfaces/ai-provider.interface";

export const toGeminiContents = (messages: AiProviderMessage[]) => {
    return messages.map((message) => {
        switch (message.type) {
            case "user":
                return {
                    role: "user" as const,
                    parts: [{ text: message.content }],
                };

            case "assistant":
                return {
                    role: "model" as const,
                    parts: [{ text: message.content }],
                };

            case "assistant_tool_call":
                return {
                    role: "model" as const,
                    parts: message.toolCalls.map((toolCall) => ({
                        ...(toolCall.providerThoughtSignature && {
                            thoughtSignature: toolCall.providerThoughtSignature,
                        }),
                        functionCall: {
                            ...(toolCall.providerId && {
                                id: toolCall.providerId,
                            }),
                            name: toolCall.name,
                            args: toolCall.arguments,
                        },
                    })),
                };
                
            case "tool_result":
                return {
                    role: "user" as const,
                    parts: [
                        {
                            functionResponse: {
                                ...(message.providerToolCallId && {
                                    id: message.providerToolCallId,
                                }),
                                name: message.name,
                                response: {
                                    result: message.content,
                                },
                            },
                        },
                    ],
                };
        }
    });
}