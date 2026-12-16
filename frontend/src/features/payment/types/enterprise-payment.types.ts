export type EnterprisePayoutStatus = "PENDING" | "PAID";

export interface EnterpriseFinancialOverviewQuery {
    page: number;
    limit: number;
    search?: string;
    status?: EnterprisePayoutStatus;
}

export interface EnterpriseFinancialOverviewItem {
    payoutId: string;
    paymentId: string;
    customerName: string;
    proposalCode: string;
    quotationCode: string;
    dealAmount: number;
    receivable: number;
    payoutStatus: EnterprisePayoutStatus;
    isPayoutEligible: boolean;
    payoutDate: string | null;
}

export interface EnterpriseFinancialOverviewSummary {
    totalDealRevenue: number;
    receivedFromAdmin: number;
    pendingPayouts: number;
    eligibleForPayout: number;
}

export interface EnterpriseFinancialOverviewResponse {
    items: EnterpriseFinancialOverviewItem[];
    summary: EnterpriseFinancialOverviewSummary;
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}
