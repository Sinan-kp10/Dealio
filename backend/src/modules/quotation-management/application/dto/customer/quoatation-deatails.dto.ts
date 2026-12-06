import { QuotationRequestStatus } from "./quotation-request-list.dto";

export interface QuotationRequestDetailsDto {
    id: string;
    productName: string;
    category: {
        id: string;
        name: string;
    };
    subCategory: {
        id: string;
        name: string;
    };
    quantity: number;
    budget: number | null;
    location: string | null;
    description: string;
    status: QuotationRequestStatus;
    createdAt: Date;
    acceptedAt: Date | null;
    cancelledAt: Date | null;
    paidAt: Date | null;
    completedAt: Date | null;
    acceptedProposalId: string | null;
    acceptedEnterpriseId: string | null;
    acceptedEnterpriseUserId: string | null;
    completionRequestedAt: Date | null;
}

export interface RespondQuotationCompletionDto {
    userId: string;
    quotationId: string;
    action: "ACCEPT" | "REJECT";
    reason?: string;
}
