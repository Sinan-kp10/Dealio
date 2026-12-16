export type AiKnowledgeRole = "CUSTOMER" | "ENTERPRISE_MANAGER";

export interface AiKnowledgeChunk {
    documentKey: string;
    sectionTitle: string;
    chunkIndex: number;
    content: string;
    allowedRoles: AiKnowledgeRole[];
    embedding: number[];
}

export interface AiKnowledgeSearchResult {
    documentKey: string;
    sectionTitle: string;
    chunkIndex: number;
    content: string;
}