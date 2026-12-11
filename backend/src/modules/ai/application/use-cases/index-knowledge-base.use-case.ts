
import type { IAiKnowledgeRepository } from "../../domain/repositories/ai-knowledge.repository.js";
import { IKnowledgeEmbeddingProcessor } from "../interfaces/knowledge-embedding-processor.interface.js";

export class IndexKnowledgeBaseUseCase {
    constructor(
        private readonly knowledgeEmbeddingProcessor: IKnowledgeEmbeddingProcessor,
        private readonly aiKnowledgeRepository: IAiKnowledgeRepository,
    ) {}

    async execute(): Promise<{ indexedChunks: number }> {
        const chunks = await this.knowledgeEmbeddingProcessor.processKnowledgeEmbeddings();

        if (chunks.length === 0) {
            return { indexedChunks: 0 };
        }

        await this.aiKnowledgeRepository.saveChunks(chunks);

        return { indexedChunks: chunks.length };
    }
}
