export interface IAiEmbeddingService {
    generateEmbeddings: (texts: string[], inputType: "document" | "query") => Promise<number[][]>;
}