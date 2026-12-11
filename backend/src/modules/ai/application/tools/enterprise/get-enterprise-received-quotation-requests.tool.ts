import type { IAiTool } from "../../interfaces/ai-tool.interface.js";
import type { AiToolExecutionContext } from "../../interfaces/ai-tool-execution-context.interface.js";
import type { IAiEnterpriseQuotationRepository } from "../../../domain/repositories/ai-enterprise-quotation.repository.js";

export class GetEnterpriseReceivedQuotationRequestsTool implements IAiTool {
    readonly definition = {
        name: "get_enterprise_received_quotation_requests",
        description:
            "Get the authenticated enterprise manager's latest received quotation requests and total count. Use when an enterprise manager asks to view or check their received quotation requests.",
        parameters: {
            type: "object",
            properties: {},
            required: [],
        },
    };

    readonly allowedRoles = ["ENTERPRISE_MANAGER"] as const;

    constructor(
        private readonly quotationRepository: IAiEnterpriseQuotationRepository,
    ) {}

    execute = async (_args: Record<string, unknown>,context: AiToolExecutionContext,): Promise<unknown> => {
        return this.quotationRepository.getLatestReceivedQuotationRequests(context.userId)
    };
}