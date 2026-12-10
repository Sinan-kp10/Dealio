export interface IAiProvider {
    generateResponse(message: string, systemInstruction: string): Promise<string>;
}
