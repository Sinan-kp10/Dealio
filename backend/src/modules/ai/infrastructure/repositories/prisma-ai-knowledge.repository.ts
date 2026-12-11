
import { Prisma } from "../../../../../generated/prisma/client.js";
import { prisma } from "../../../../infrastructure/database/prisma/prisma-client.js";

import type { AiKnowledgeChunk } from "../../domain/entities/ai-knowledge-chunk.entity.js";
import type { IAiKnowledgeRepository } from "../../domain/repositories/ai-knowledge.repository.js";

export class PrismaAiKnowledgeRepository implements IAiKnowledgeRepository {
    saveChunks = async (chunks: AiKnowledgeChunk[]): Promise<void> => {
        if (chunks.length === 0) {
            return;
        }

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

        await prisma.$executeRaw`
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
            ON CONFLICT (document_key, chunk_index)
            DO UPDATE SET
                section_title = EXCLUDED.section_title,
                content = EXCLUDED.content,
                allowed_roles = EXCLUDED.allowed_roles,
                embedding = EXCLUDED.embedding,
                updated_at = CURRENT_TIMESTAMP
        `;
    };
}
