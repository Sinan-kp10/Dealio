export type EnterpriseAccountStatus = "ACTIVE" | "SUSPENDED" | "PENDING" | "REJECTED";

export interface EnterpriseDetailsResponseDto {
    id: string;
    accountId: string;
    name: string;
    email: string;
    avatarUrl: string | null;
    status: EnterpriseAccountStatus;
    suspensionReason: string | null;
    contactPerson: string;
    phone: string;
    category: string;
    subcategories: string[];
    description: string;
    createdAt: string;
    stats: {
        totalProposalsCreated: number;
        totalProposalsAccepted: number;
        completedDealValue: number;
    };
    kyc: {
        businessType: string;
        legalEntityName: string;
        documentType: string;
        documentUrl: string;
        updatedAt: string;
    };
    bank: {
        accountHolderName: string;
        accountNumber: string;
        ifscCode: string;
        accountType: string;
        upiId: string | null;
    };
}
