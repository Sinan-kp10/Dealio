import { AiKnowledgeChunk, AiKnowledgeRole, AiKnowledgeSearchResult } from "../entities/ai-knowledge.entity";

export interface IAiKnowledgeRepository {
    saveChunks: (chunks: AiKnowledgeChunk[]) => Promise<void>;
    searchSimilarChunks: (queryEmbedding: number[], role: AiKnowledgeRole, limit: number) => Promise<AiKnowledgeSearchResult[]>;
}