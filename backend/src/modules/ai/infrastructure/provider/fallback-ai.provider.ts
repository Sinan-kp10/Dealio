import type { AiProviderMessage, AiProviderResponse, AiProviderTool, IAiProvider } from "../../application/interfaces/ai-provider.interface.js";
import { BadGatewayError } from "../../../../shared/errors/app-error.js";

export class FallbackAiProvider implements IAiProvider {
    constructor(
        private readonly primaryProvider: IAiProvider,
        private readonly fallbackProvider: IAiProvider,
    ) {}

    generateResponse = async(message: AiProviderMessage[], systemInstruction: string,tools: AiProviderTool[]): Promise<AiProviderResponse> =>{
        try {
            return await this.primaryProvider.generateResponse(message, systemInstruction,tools);
        } catch (error) {
            if (!(error instanceof BadGatewayError)) {
                throw error;
            }

            return this.fallbackProvider.generateResponse(message, systemInstruction,tools);
        }
    }
}
