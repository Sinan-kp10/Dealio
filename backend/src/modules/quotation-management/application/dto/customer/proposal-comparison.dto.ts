export interface ProposalComparisonItemDto {
    id: string;
    enterprise: {
        id: string;
        name: string;
    };
    itemName: string;
    description: string;
    quantity: number;
    unitPrice: number;
    totalAmount: number;
    deliveryTimeline: string;
    warrantyCoverage: string;
    replacementPolicy: string;
    additionalNotes: string | null;
}

export interface ProposalComparisonDataDto {
    quotation: {
        productName: string;
        description: string;
        quantity: number;
        budget: number | null;
        location: string | null;
    };
    proposals: ProposalComparisonItemDto[];
}

export interface CompareQuotationProposalsResultDto {
    recommendedProposalId: string;
    explanation: string;
}