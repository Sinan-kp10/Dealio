
import { VoyageAIClient } from "voyageai";
import { env } from "../../../../config/env";
import { AppError } from "../../../../shared/errors/app-error";
import { HttpStatusCode } from "../../../../shared/enums/http-status-code.enum";
import { IAiEmbeddingService } from "../../application/interfaces/ai-embedding.interface";

type EmbeddingInputType = "document" | "query";

export class VoyageEmbeddingService implements IAiEmbeddingService {
    private readonly client: VoyageAIClient;

    constructor() {
        this.client = new VoyageAIClient({
            apiKey: env.voyage.apiKey,
            maxRetries: 2,
            timeoutInSeconds: 60,
        });
    }

    generateEmbeddings= async(texts: string[],inputType: EmbeddingInputType): Promise<number[][]>=> {
        if (texts.length === 0) return [];

        const response = await this.client.embed({
            input: texts,
            model: "voyage-4",
            inputType,
            outputDimension: 1024,
            outputDtype: "float",
            truncation: false,
        });

        if (!response.data) {
            throw new AppError("Voyage AI returned no embedding data.",HttpStatusCode.BAD_GATEWAY,);
        }

        return response.data.map((item) => {
            if (!item.embedding) {
                throw new AppError("Voyage AI returned an invalid embedding.",HttpStatusCode.BAD_GATEWAY);
            }

            return item.embedding;
        });
    }
}
