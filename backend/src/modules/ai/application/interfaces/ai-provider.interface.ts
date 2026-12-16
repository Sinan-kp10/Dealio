export interface AiProviderToolCall {
    id: string;
    providerId?: string;
    providerThoughtSignature?: string;
    name: string;
}

export interface AiProviderResponse {
    text?: string;
    toolCalls?: AiProviderToolCall[];
}

export interface AiProviderTool {
    name: string;
    description: string;
}

export type AiProviderMessage =
    | {type: "user";content: string  }
    | { type: "assistant"; content: string }
    | { type: "assistant_tool_call"; toolCalls: AiProviderToolCall[] }
    | {
        type: "tool_result";
        toolCallId: string;
        providerToolCallId?: string;
        name: string;
        content: string;
    }
  
export interface IAiProvider {
    generateResponse(message: AiProviderMessage[],systemInstruction: string,tools: AiProviderTool[]): Promise<AiProviderResponse>;
}