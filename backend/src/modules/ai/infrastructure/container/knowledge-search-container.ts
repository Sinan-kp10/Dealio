import { SearchAiKnowledgeUseCase } from "../../application/use-cases/search-ai-knowledge.use-case.js";
import { PrismaAiKnowledgeRepository } from "../repositories/prisma-ai-knowledge.repository.js";
import { VoyageEmbeddingService } from "../embeddings/voyage-embedding.service.js";

const embeddingService = new VoyageEmbeddingService();
const knowledgeRepository = new PrismaAiKnowledgeRepository();

export const searchAiKnowledgeUseCase = new SearchAiKnowledgeUseCase(
    embeddingService,
    knowledgeRepository,
);