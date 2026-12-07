export interface EnterpriseDashboardQueryDto {
    userId: string;
    year?: number;
}

export interface EnterpriseDashboardSummaryDto {
    totalRevenue: number;
    completedProposals: number;
    proposalsSubmitted: number;
    pendingPayouts: number;
}

export interface EnterpriseMonthlyRevenueDto {
    month: string;
    proposalAmount: number;
    customerPaid: number;
}

export interface EnterpriseProposalStatusDto {
    completed: number;
    accepted: number;
    pending: number;
    rejected: number;
}

export interface EnterpriseOpenQuotationDto {
    id: string;
    quotationCode: string;
    productName: string;
    quantity: number;
    requestedDate: string;
}

export interface EnterpriseDashboardResponseDto {
    summary: EnterpriseDashboardSummaryDto;
    monthlyRevenue: EnterpriseMonthlyRevenueDto[];
    proposalStatus: EnterpriseProposalStatusDto;
    openQuotations: EnterpriseOpenQuotationDto[];
    availableYears: number[];
}

export interface EnterpriseDashboardRawDataDto {
    totalRevenue: number;
    pendingPayouts: number;
    completedProposals: number;
    proposalsSubmitted: number;
    acceptedProposals: number;
    pendingProposals: number;
    rejectedProposals: number;
    yearlyProposals: {
        totalAmount: number;
        createdAt: Date;
        paidAmount: number;
    }[];
    openQuotations: EnterpriseOpenQuotationDto[];
}
