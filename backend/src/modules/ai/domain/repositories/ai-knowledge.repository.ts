import { AiKnowledgeChunk } from "../entities/ai-knowledge-chunk.entity";

export interface IAiKnowledgeRepository {
    saveChunks(chunks: AiKnowledgeChunk[]): Promise<void>;
}