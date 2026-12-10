import { GenerateChatbotResponseUseCase } from "../application/use-cases/generate-chatbot-response.use-case";
import { GetAiMessagesUseCase } from "../application/use-cases/get-ai-messages.use-case";
import { AiController } from "../presentation/controllers/ai.controller";
import { FallbackAiProvider } from "./provider/fallback-ai.provider";
import { GeminiService } from "./provider/gemini/gemini.service";
import { GroqService } from "./provider/groq/groq.service";
import { PrismaAiConversationRepository } from "./repositories/prisma-ai-conversation.repository";

const geminiService = new GeminiService();
const groqService = new GroqService();

const aiProvider = new FallbackAiProvider(geminiService, groqService);
const aiConversationRepository = new PrismaAiConversationRepository();

export const generateChatbotResponseUseCase = new GenerateChatbotResponseUseCase(
  aiProvider,
  aiConversationRepository
);
export const getAiMessagesUseCase = new GetAiMessagesUseCase(aiConversationRepository);

export const aiController = new AiController(
  generateChatbotResponseUseCase,
  getAiMessagesUseCase
);
