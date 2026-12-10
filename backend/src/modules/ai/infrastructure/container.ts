import { GenerateChatbotResponseUseCase } from "../application/use-cases/generate-chatbot-response.use-case.js";
import { AiController } from "../presentation/controllers/ai.controller.js";
import { FallbackAiProvider } from "./provider/fallback-ai.provider.js";
import { GeminiService } from "./provider/gemini/gemini.service.js";
import { GroqService } from "./provider/groq/groq.service.js";

const geminiService = new GeminiService();
const groqService = new GroqService();

const aiProvider = new FallbackAiProvider(geminiService, groqService);

const generateChatbotResponseUseCase = new GenerateChatbotResponseUseCase(aiProvider);

export const aiController = new AiController(generateChatbotResponseUseCase);
