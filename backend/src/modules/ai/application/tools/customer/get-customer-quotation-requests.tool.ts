import type { IAiTool } from "../../interfaces/ai-tool.interface.js";
import type { AiToolExecutionContext } from "../../interfaces/ai-tool-execution-context.interface.js";
import type { IAiCustomerQuotationRepository } from "../../../domain/repositories/ai-customer-quotation.repository.js";

export class GetCustomerQuotationRequestsTool implements IAiTool {
    readonly definition = {
        name: "get_customer_quotation_requests",
        description:"Get the authenticated customer's latest quotation requests and total count. Use when the customer asks to view or check their quotation requests.",
        parameters: {
            type: "object",
            properties: {},
            required: [],
        },
    };

    readonly allowedRoles = ["CUSTOMER"] as const;

    constructor(
        private readonly quotationRepository: IAiCustomerQuotationRepository,
    ) {}

    execute = async ( _args: Record<string, unknown>, context: AiToolExecutionContext): Promise<unknown> => {
        return this.quotationRepository.getLatestQuotationRequests(context.userId);
    };
}
