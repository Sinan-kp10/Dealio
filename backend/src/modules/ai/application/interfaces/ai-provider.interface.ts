export interface AiProviderToolCall {
    id: string;
    name: string;
    arguments: Record<string, unknown>;
}

export interface AiProviderResponse {
    text?: string;
    toolCalls?: AiProviderToolCall[];
}

export interface AiProviderTool {
    name: string;
    description: string;
    parameters: Record<string, unknown>;
}

export interface IAiProvider {
    generateResponse(message: string,systemInstruction: string,tools: AiProviderTool[]): Promise<AiProviderResponse>;
}