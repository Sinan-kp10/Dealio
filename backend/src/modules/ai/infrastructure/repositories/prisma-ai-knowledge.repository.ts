import { Prisma } from "../../../../../generated/prisma/client.js";
import { prisma } from "../../../../infrastructure/database/prisma/prisma-client.js";
import type { AiKnowledgeChunk, AiKnowledgeRole, AiKnowledgeSearchResult } from "../../domain/entities/ai-knowledge.entity.js";
import type { IAiKnowledgeRepository } from "../../domain/repositories/ai-knowledge.repository.js";

export class PrismaAiKnowledgeRepository implements IAiKnowledgeRepository {
    saveChunks = async (chunks: AiKnowledgeChunk[]): Promise<void> => {

        const values = chunks.map((chunk) => {
            const embedding = `[${chunk.embedding.join(",")}]`;

            return Prisma.sql`
                (
                    gen_random_uuid(),
                    ${chunk.documentKey},
                    ${chunk.sectionTitle},
                    ${chunk.chunkIndex},
                    ${chunk.content},
                    ARRAY[${Prisma.join(chunk.allowedRoles)}]::ai_knowledge_role[],
                    ${embedding}::vector,
                    CURRENT_TIMESTAMP,
                    CURRENT_TIMESTAMP
                )
            `;
        });

        await prisma.$transaction(async (tx) => {
            await tx.ai_knowledge_chunks.deleteMany();

            await tx.$executeRaw`
                INSERT INTO ai_knowledge_chunks (
                    id,
                    document_key,
                    section_title,
                    chunk_index,
                    content,
                    allowed_roles,
                    embedding,
                    created_at,
                    updated_at
                )
                VALUES ${Prisma.join(values)}
            `;
        });
    };

    searchSimilarChunks = async (queryEmbedding: number[], role: AiKnowledgeRole, limit: number): Promise<AiKnowledgeSearchResult[]> => {
        const embedding = `[${queryEmbedding.join(",")}]`;

        return prisma.$queryRaw<AiKnowledgeSearchResult[]>`
            SELECT
                document_key AS "documentKey",
                section_title AS "sectionTitle",
                chunk_index AS "chunkIndex",
                content
            FROM ai_knowledge_chunks
            WHERE allowed_roles @> ARRAY[${role}]::ai_knowledge_role[]
            ORDER BY embedding <=> ${embedding}::vector
            LIMIT ${limit}
        `;
    };
}
