
import { IndexKnowledgeBaseUseCase } from "../../application/use-cases/index-knowledge-base.use-case";
import { KnowledgeEmbeddingProcessor } from "../embeddings/knowledge-embedding-processor";
import { VoyageEmbeddingService } from "../embeddings/voyage-embedding.service";
import { PrismaAiKnowledgeRepository } from "../repositories/prisma-ai-knowledge.repository";

const voyageEmbeddingService = new VoyageEmbeddingService();
const knowledgeEmbeddingProcessor = new KnowledgeEmbeddingProcessor(voyageEmbeddingService);
const aiKnowledgeRepository = new PrismaAiKnowledgeRepository();

export const indexKnowledgeBaseUseCase = new IndexKnowledgeBaseUseCase(
    knowledgeEmbeddingProcessor,
    aiKnowledgeRepository,
);
