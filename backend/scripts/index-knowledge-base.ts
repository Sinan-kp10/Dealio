import { indexKnowledgeBaseUseCase } from "../src/modules/ai/infrastructure/container/knowledge-indexing-container";

const indexKnowledgeBase = async (): Promise<void> => {
    try {
        const result = await indexKnowledgeBaseUseCase.execute();

        console.log("Knowledge base indexed successfully.");
        console.log(result);
    } catch (error) {
        console.error("Knowledge base indexing failed:", error);
        process.exitCode = 1;
    }
};

indexKnowledgeBase();