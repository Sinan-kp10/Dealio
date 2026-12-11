import { AppError } from "../../../../shared/errors/app-error";
import { HttpStatusCode } from "../../../../shared/enums/http-status-code.enum";
import { processKnowledgeDocuments } from "../knowledge/knowledge-document-processor";
import { VoyageEmbeddingService } from "./voyage-embedding.service";

export class KnowledgeEmbeddingProcessor {
    constructor(
        private readonly voyageEmbeddingService: VoyageEmbeddingService,
    ) {}

    processKnowledgeEmbeddings = async() => {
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
    }
}