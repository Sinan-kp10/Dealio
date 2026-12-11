
import type { AiKnowledgeChunk } from "../../domain/entities/ai-knowledge-chunk.entity.js";

export interface IKnowledgeEmbeddingProcessor {
    processKnowledgeEmbeddings(): Promise<AiKnowledgeChunk[]>;
}
