import type { IAiProvider } from "../../application/interfaces/ai-provider.interface.js";
import { BadGatewayError } from "../../../../shared/errors/app-error.js";

export class FallbackAiProvider implements IAiProvider {
    constructor(
        private readonly primaryProvider: IAiProvider,
        private readonly fallbackProvider: IAiProvider,
    ) {}

    async generateResponse(message: string, systemInstruction: string): Promise<string> {
        try {
            return await this.primaryProvider.generateResponse(message, systemInstruction);
        } catch (error) {
            if (!(error instanceof BadGatewayError)) {
                throw error;
            }

            return this.fallbackProvider.generateResponse(message, systemInstruction);
        }
    }
}
