import type { AiKnowledgeChunk } from "../../domain/entities/ai-knowledge.entity.js";

export interface IKnowledgeEmbeddingProcessor {
    processKnowledgeEmbeddings(): Promise<AiKnowledgeChunk[]>;
}
