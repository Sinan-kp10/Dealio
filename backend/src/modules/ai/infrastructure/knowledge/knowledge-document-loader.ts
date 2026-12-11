import { readFile } from "node:fs/promises";
import path from "node:path";
import { KNOWLEDGE_DOCUMENTS } from "./knowledge-documents";
import { AppError } from "../../../../shared/errors/app-error";
import { HttpStatusCode } from "../../../../shared/enums/http-status-code.enum";

export const loadKnowledgeDocuments = async () => {
  return Promise.all(
    KNOWLEDGE_DOCUMENTS.map(async (document) => {
        const filePath = path.join(
            process.cwd(),
            "knowledge-base",
            document.fileName,
        );

        try {
            const content = await readFile(filePath, "utf-8");

            return {
                ...document,
                content,
            };
        } catch {
            throw new AppError(`Failed to load knowledge document: ${document.fileName}`, HttpStatusCode.INTERNAL_SERVER_ERROR);
        }
    }),
  );
};