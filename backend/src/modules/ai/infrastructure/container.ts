import { GenerateChatbotResponseUseCase } from "../application/use-cases/generate-chatbot-response.use-case";
import { AiController } from "../presentation/controllers/ai.controller";
import { FallbackAiProvider } from "./provider/fallback-ai.provider";
import { GeminiService } from "./provider/gemini/gemini.service";
import { GroqService } from "./provider/groq/groq.service";

const geminiService = new GeminiService();
const groqService = new GroqService();

const aiProvider = new FallbackAiProvider(geminiService, groqService);

export const generateChatbotResponseUseCase = new GenerateChatbotResponseUseCase(aiProvider);

export const aiController = new AiController(generateChatbotResponseUseCase);
