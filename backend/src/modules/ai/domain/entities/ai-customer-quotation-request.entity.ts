export interface AiCustomerQuotationRequest {
    id: string;
    quotationCode: string;
    productName: string;
    quantity: number;
    status: string;
    createdAt: string;
}

export interface AiCustomerQuotationRequestsResult {
    totalCount: number;
    hasMore: boolean;
    quotationRequests: AiCustomerQuotationRequest[];
}