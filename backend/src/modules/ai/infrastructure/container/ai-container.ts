import { GenerateChatbotResponseUseCase } from "../../application/use-cases/generate-chatbot-response.use-case.js";
import { GetAiMessagesUseCase } from "../../application/use-cases/get-ai-messages.use-case.js";
import { SearchAiKnowledgeUseCase } from "../../application/use-cases/search-ai-knowledge.use-case.js";
import { AiToolRegistry } from "../../application/tools/ai-tool.registry.js";
import { GetCustomerQuotationRequestsTool } from "../../application/tools/customer/get-customer-quotation-requests.tool.js";
import { GetEnterpriseReceivedQuotationRequestsTool } from "../../application/tools/enterprise/get-enterprise-received-quotation-requests.tool.js";
import { AiController } from "../../presentation/controllers/ai.controller.js";
import { FallbackAiProvider } from "../provider/fallback-ai.provider.js";
import { GeminiService } from "../provider/gemini/gemini.service.js";
import { GroqService } from "../provider/groq/groq.service.js";
import { PrismaAiConversationRepository } from "../repositories/prisma-ai-conversation.repository.js";
import { PrismaAiKnowledgeRepository } from "../repositories/prisma-ai-knowledge.repository.js";
import { PrismaAiCustomerQuotationRepository } from "../repositories/prisma-ai-customer-quotation.repository.js";
import { PrismaAiEnterpriseQuotationRepository } from "../repositories/prisma-ai-enterprise-quotation.repository.js";
import { VoyageEmbeddingService } from "../embeddings/voyage-embedding.service.js";
import { CompareProposalsUseCase } from "../../application/use-cases/compare-proposals.use-case.js";

// AI providers
const geminiService = new GeminiService();
const groqService = new GroqService();
const aiProvider = new FallbackAiProvider(geminiService, groqService);

// Repositories
const aiConversationRepository = new PrismaAiConversationRepository();
const aiKnowledgeRepository = new PrismaAiKnowledgeRepository();
const customerQuotationRepository = new PrismaAiCustomerQuotationRepository();
const enterpriseQuotationRepository = new PrismaAiEnterpriseQuotationRepository();

// RAG
const embeddingService = new VoyageEmbeddingService();

const searchAiKnowledgeUseCase = new SearchAiKnowledgeUseCase(embeddingService,aiKnowledgeRepository,);

// Tool registry
const aiToolRegistry = new AiToolRegistry();

aiToolRegistry.register( new GetCustomerQuotationRequestsTool(customerQuotationRepository),);

aiToolRegistry.register(new GetEnterpriseReceivedQuotationRequestsTool(enterpriseQuotationRepository));

// Use cases
const generateChatbotResponseUseCase = new GenerateChatbotResponseUseCase(
    aiProvider,
    aiConversationRepository,
    searchAiKnowledgeUseCase,
    aiToolRegistry,
);

const getAiMessagesUseCase = new GetAiMessagesUseCase( aiConversationRepository);

// Controller
export const aiController = new AiController(generateChatbotResponseUseCase,getAiMessagesUseCase);

//Proposal comparison
export const aiProposalComparisonService = new CompareProposalsUseCase(aiProvider);
