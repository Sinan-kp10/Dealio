import { GoogleGenAI } from "@google/genai";
import { env } from "../../../../../config/env";

export const geminiClient = new GoogleGenAI({
    apiKey: env.gemini.apiKey,
    httpOptions: {
        timeout: 15_000,
        retryOptions: {
            attempts: 1,
        },
    },
});
