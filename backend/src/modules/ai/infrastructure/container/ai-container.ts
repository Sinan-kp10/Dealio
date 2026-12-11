import { GenerateChatbotResponseUseCase } from "../../application/use-cases/generate-chatbot-response.use-case.js";
import { GetAiMessagesUseCase } from "../../application/use-cases/get-ai-messages.use-case.js";
import { SearchAiKnowledgeUseCase } from "../../application/use-cases/search-ai-knowledge.use-case.js";
import { AiController } from "../../presentation/controllers/ai.controller.js";
import { FallbackAiProvider } from "../provider/fallback-ai.provider.js";
import { GeminiService } from "../provider/gemini/gemini.service.js";
import { GroqService } from "../provider/groq/groq.service.js";
import { PrismaAiConversationRepository } from "../repositories/prisma-ai-conversation.repository.js";
import { PrismaAiKnowledgeRepository } from "../repositories/prisma-ai-knowledge.repository.js";
import { VoyageEmbeddingService } from "../embeddings/voyage-embedding.service.js";

const geminiService = new GeminiService();
const groqService = new GroqService();

const aiProvider = new FallbackAiProvider(geminiService, groqService);
const aiConversationRepository = new PrismaAiConversationRepository();
const aiKnowledgeRepository = new PrismaAiKnowledgeRepository();
const embeddingService = new VoyageEmbeddingService();

const searchAiKnowledgeUseCase = new SearchAiKnowledgeUseCase(embeddingService, aiKnowledgeRepository);

const generateChatbotResponseUseCase = new GenerateChatbotResponseUseCase(aiProvider, aiConversationRepository, searchAiKnowledgeUseCase);

const getAiMessagesUseCase = new GetAiMessagesUseCase(aiConversationRepository);

export const aiController = new AiController(generateChatbotResponseUseCase, getAiMessagesUseCase);