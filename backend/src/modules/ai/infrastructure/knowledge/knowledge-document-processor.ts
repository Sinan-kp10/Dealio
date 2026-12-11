import { loadKnowledgeDocuments } from "./knowledge-document-loader";
import { chunkKnowledgeDocument } from "./knowledge-chunker";

export const processKnowledgeDocuments = async () => {
    const documents = await loadKnowledgeDocuments();

    const chunks = documents.flatMap((document) =>
        chunkKnowledgeDocument(document),
    );

    return chunks;
};