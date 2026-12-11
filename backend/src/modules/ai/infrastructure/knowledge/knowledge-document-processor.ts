import { loadKnowledgeDocuments } from "./knowledge-document-loader";
import { chunkKnowledgeDocument } from "./knowledge-chunker";
import { cleanMarkdown } from "../utils/markdown-cleaner";

export const processKnowledgeDocuments = async () => {
    const documents = await loadKnowledgeDocuments();

    const chunks = documents.flatMap((document) =>
        chunkKnowledgeDocument({
            ...document,
            content: cleanMarkdown(document.content),
        }),
    );

    return chunks;
};