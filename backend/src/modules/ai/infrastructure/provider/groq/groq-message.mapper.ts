
import type { ChatCompletionMessageParam } from "groq-sdk/resources/chat/completions";
import { AiProviderMessage } from "../../../application/interfaces/ai-provider.interface";

export const toGroqMessages = (messages: AiProviderMessage[]): ChatCompletionMessageParam[] => {
    return messages.map((message): ChatCompletionMessageParam => {
        switch (message.type) {
            case "user":
                return {
                    role: "user",
                    content: message.content,
                };

            case "assistant":
                return {
                    role: "assistant",
                    content: message.content,
                };

            case "assistant_tool_call":
                return {
                    role: "assistant",
                    tool_calls: message.toolCalls.map((toolCall) => ({
                        id: toolCall.id,
                        type: "function",
                        function: {
                            name: toolCall.name,
                            arguments: JSON.stringify(toolCall.arguments),
                        },
                    })),
                };

            case "tool_result":
                return {
                    role: "tool",
                    tool_call_id: message.toolCallId,
                    content: message.content,
                };
        }
    });
};
