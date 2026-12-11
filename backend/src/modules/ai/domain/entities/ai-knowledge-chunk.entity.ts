export interface AiKnowledgeChunk {
    documentKey: string;
    sectionTitle: string;
    chunkIndex: number;
    content: string;
    allowedRoles: ("CUSTOMER" | "ENTERPRISE_MANAGER")[];
    embedding: number[];
}