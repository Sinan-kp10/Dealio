import type { AiKnowledgeRole, AiKnowledgeSearchResult } from "../../domain/entities/ai-knowledge.entity.js";
import type { IAiKnowledgeRepository } from "../../domain/repositories/ai-knowledge.repository.js";
import type { IAiEmbeddingService } from "../interfaces/ai-embedding.interface.js";

export class SearchAiKnowledgeUseCase {
    constructor(
        private readonly embeddingService: IAiEmbeddingService,
        private readonly knowledgeRepository: IAiKnowledgeRepository,
    ) {}

    execute = async (question: string, role: AiKnowledgeRole, limit: number = 3): Promise<AiKnowledgeSearchResult[]> => {
        const embeddings = await this.embeddingService.generateEmbeddings([question], "query");

        const queryEmbedding = embeddings[0];

        if (!queryEmbedding) {
            throw new Error("Failed to generate question embedding.");
        }

        return this.knowledgeRepository.searchSimilarChunks(queryEmbedding, role, limit);
    };
}