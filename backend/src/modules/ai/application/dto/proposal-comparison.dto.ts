export interface ProposalComparisonDataDto {
    quotation: {
        productName: string;
        description: string;
        quantity: number;
        budget: number | null;
        location: string | null;
    };
    proposals: {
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
    }[];
}

export interface ProposalComparisonResultDto {
    recommendedProposalId: string | null;
    explanation: string;
}