export interface EnterpriseDashboardSummary {
    totalRevenue: number;
    completedProposals: number;
    proposalsSubmitted: number;
    pendingPayouts: number;
}

export interface EnterpriseMonthlyRevenue {
    month: string;
    proposalAmount: number;
    customerPaid: number;
}

export interface EnterpriseProposalStatus {
    completed: number;
    accepted: number;
    pending: number;
    rejected: number;
}

export interface EnterpriseOpenQuotation {
    id: string;
    quotationCode: string;
    productName: string;
    quantity: number;
    requestedDate: string;
}

export interface EnterpriseDashboardResponse {
    summary: EnterpriseDashboardSummary;
    monthlyRevenue: EnterpriseMonthlyRevenue[];
    proposalStatus: EnterpriseProposalStatus;
    openQuotations: EnterpriseOpenQuotation[];
    availableYears: number[];
}
