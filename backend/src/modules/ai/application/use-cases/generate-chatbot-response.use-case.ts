import type { IUseCase } from "../../../../shared/application/base.usecase.js";
import { BadGatewayError } from "../../../../shared/errors/app-error.js";
import type { IAiConversationRepository } from "../../domain/repositories/ai-conversation.repository.js";
import type { GenerateChatbotResponseDto } from "../dto/generate-chatbot-response.dto.js";
import type {AiProviderMessage,IAiProvider,} from "../interfaces/ai-provider.interface.js";
import type { AiToolExecutionContext } from "../interfaces/ai-tool-execution-context.interface.js";
import { AiToolRegistry } from "../tools/ai-tool.registry.js";
import { DEALIO_ASSISTANT_PROMPT } from "../prompts/chatbot/dealio-assistant.prompt.js";
import { SearchAiKnowledgeUseCase } from "./search-ai-knowledge.use-case.js";

const MAX_TOOL_ROUNDS = 3;

export class GenerateChatbotResponseUseCase implements IUseCase<GenerateChatbotResponseDto,string> {
  constructor(
    private readonly aiProvider: IAiProvider,
    private readonly aiConversationRepository: IAiConversationRepository,
    private readonly searchAiKnowledgeUseCase: SearchAiKnowledgeUseCase,
    private readonly aiToolRegistry: AiToolRegistry,
  ) {}

  execute = async ({role,userId,message,}: GenerateChatbotResponseDto): Promise<string> => {
    const conversation = await this.aiConversationRepository.upsertConversation(userId);

    await this.aiConversationRepository.saveMessage(conversation.id,"USER",message);

    const knowledgeChunks = await this.searchAiKnowledgeUseCase.execute(message,role);

    const knowledgeContext = knowledgeChunks.map((chunk) => chunk.content).join("\n\n");

    const systemInstruction = `${DEALIO_ASSISTANT_PROMPT}
      AUTHENTICATED USER ROLE: ${role}
      RELEVANT KNOWLEDGE: ${knowledgeContext || "No relevant knowledge was found."}
      Answer using the relevant knowledge and the user's role.`;

    const availableTools = this.aiToolRegistry.getAvailableTools(role);

    const conversationHistory = await this.aiConversationRepository.getMessages(conversation.id,undefined,10)

    const messages: AiProviderMessage[] =conversationHistory.messages.map((item) => ({
      type: item.role === "USER" ? "user" : "assistant",
      content: item.content,
    }));

    const executionContext: AiToolExecutionContext = {userId,role};

    let response = await this.aiProvider.generateResponse(
      messages,
      systemInstruction,
      availableTools,
    );

    let toolRounds = 0;

    while (response.toolCalls?.length) {
      if (toolRounds >= MAX_TOOL_ROUNDS) {
        throw new BadGatewayError("The AI exceeded the maximum number of tool execution rounds.");
      }

      toolRounds++;

      messages.push({
        type: "assistant_tool_call",
        toolCalls: response.toolCalls,
      });

      const toolResults = await Promise.all(
        response.toolCalls.map(async (toolCall) => {
            const result = await this.aiToolRegistry.execute(
              toolCall.name,
              toolCall.arguments,
              executionContext,
            );

            return {
              type: "tool_result" as const,
              toolCallId: toolCall.id,
              providerToolCallId: toolCall.providerId,
              name: toolCall.name,
              content: JSON.stringify(result) ?? "null",
            };
        }),
      );

      messages.push(...toolResults);

      response = await this.aiProvider.generateResponse(
        messages,
        systemInstruction,
        availableTools,
      );
    }

    const reply = response.text?.trim();

    if (!reply) {
      throw new BadGatewayError("The AI returned an empty response.");
    }

    await this.aiConversationRepository.saveMessage(conversation.id,"AI_ASSISTANT",reply);

    return reply;
  };
}
