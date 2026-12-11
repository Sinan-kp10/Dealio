import { AppError } from "../../../../shared/errors/app-error";
import { HttpStatusCode } from "../../../../shared/enums/http-status-code.enum";
import type { AiKnowledgeChunk } from "../../domain/entities/ai-knowledge-chunk.entity.js";
import type { IKnowledgeEmbeddingProcessor } from "../../application/interfaces/knowledge-embedding-processor.interface.js";
import { processKnowledgeDocuments } from "../knowledge/knowledge-document-processor";
import { VoyageEmbeddingService } from "./voyage-embedding.service";

export class KnowledgeEmbeddingProcessor implements IKnowledgeEmbeddingProcessor {
    constructor(
        private readonly voyageEmbeddingService: VoyageEmbeddingService,
    ) {}

    processKnowledgeEmbeddings = async (): Promise<AiKnowledgeChunk[]> => {
        const chunks = await processKnowledgeDocuments();

        if (chunks.length === 0) {
            return [];
        }

        const embeddings = await this.voyageEmbeddingService.generateEmbeddings(
            chunks.map((chunk) => chunk.content),
            "document",
        );

        if (embeddings.length !== chunks.length) {
            throw new AppError("Embedding count does not match knowledge chunk count.",HttpStatusCode.BAD_GATEWAY);
        }

        return chunks.map((chunk, index) => ({
            ...chunk,
            embedding: embeddings[index],
        }));
    };
}