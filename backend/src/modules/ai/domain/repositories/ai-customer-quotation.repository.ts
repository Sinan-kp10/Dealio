import { AiCustomerQuotationRequestsResult } from "../entities/ai-customer-quotation-request.entity";

export interface IAiCustomerQuotationRepository {
    getLatestQuotationRequests(customerId: string): Promise<AiCustomerQuotationRequestsResult>;
}
