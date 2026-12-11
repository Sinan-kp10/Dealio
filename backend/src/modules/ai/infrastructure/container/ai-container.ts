import { GenerateChatbotResponseUseCase } from "../../application/use-cases/generate-chatbot-response.use-case";
import { GetAiMessagesUseCase } from "../../application/use-cases/get-ai-messages.use-case";
import { IndexKnowledgeBaseUseCase } from "../../application/use-cases/index-knowledge-base.use-case";
import { AiController } from "../../presentation/controllers/ai.controller";
import { KnowledgeEmbeddingProcessor } from "../embeddings/knowledge-embedding-processor";
import { VoyageEmbeddingService } from "../embeddings/voyage-embedding.service";
import { FallbackAiProvider } from "../provider/fallback-ai.provider";
import { GeminiService } from "../provider/gemini/gemini.service";
import { GroqService } from "../provider/groq/groq.service";
import { PrismaAiConversationRepository } from "../repositories/prisma-ai-conversation.repository";
import { PrismaAiKnowledgeRepository } from "../repositories/prisma-ai-knowledge.repository";


const geminiService = new GeminiService();
const groqService = new GroqService();

const aiProvider = new FallbackAiProvider(geminiService, groqService);
const aiConversationRepository = new PrismaAiConversationRepository();

const generateChatbotResponseUseCase = new GenerateChatbotResponseUseCase(
  aiProvider,
  aiConversationRepository
);
const getAiMessagesUseCase = new GetAiMessagesUseCase(aiConversationRepository);

const voyageEmbeddingService = new VoyageEmbeddingService();
const knowledgeEmbeddingProcessor = new KnowledgeEmbeddingProcessor(voyageEmbeddingService);
const aiKnowledgeRepository = new PrismaAiKnowledgeRepository();

export const indexKnowledgeBaseUseCase = new IndexKnowledgeBaseUseCase(
  knowledgeEmbeddingProcessor,
  aiKnowledgeRepository,
);

export const aiController = new AiController(
  generateChatbotResponseUseCase,
  getAiMessagesUseCase,
);


