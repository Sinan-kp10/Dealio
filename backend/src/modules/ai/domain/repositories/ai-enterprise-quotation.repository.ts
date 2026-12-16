import type { AiEnterpriseQuotationRequestsResult } from "../entities/ai-enterprise-quotation-request.entity.js";

export interface IAiEnterpriseQuotationRepository {
    getLatestReceivedQuotationRequests(userId: string): Promise<AiEnterpriseQuotationRequestsResult>;
}