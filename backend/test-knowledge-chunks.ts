import { processKnowledgeDocuments } from "./src/modules/ai/infrastructure/knowledge/knowledge-document-processor";

const main = async () => {
  const chunks = await processKnowledgeDocuments();

  console.log("Total chunks:", chunks.length);

  console.dir(chunks, { depth: null });
};

main().catch(console.error);