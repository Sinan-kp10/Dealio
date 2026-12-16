export interface AiEnterpriseQuotationRequest {
    id: string;
    quotationCode: string;
    productName: string;
    quantity: number;
    status: string;
    createdAt: string;
}

export interface AiEnterpriseQuotationRequestsResult {
    totalCount: number;
    hasMore: boolean;
    quotationRequests: AiEnterpriseQuotationRequest[];
}