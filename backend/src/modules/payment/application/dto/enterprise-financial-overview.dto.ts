import { AdminPayoutFilterStatus } from "./admin-payment.dto";

export interface EnterpriseFinancialOverviewQueryDto {
    page: number;
    limit: number;
    search?: string;
    status?: AdminPayoutFilterStatus;
}

export interface GetEnterpriseFinancialOverviewInputDto {
    userId: string;
    query: EnterpriseFinancialOverviewQueryDto;
}

export interface EnterpriseFinancialOverviewItemDto {
    payoutId: string;
    paymentId: string;
    customerName: string;
    proposalCode: string;
    quotationCode: string;
    dealAmount: number;
    receivable: number;
    payoutStatus: AdminPayoutFilterStatus;
    isPayoutEligible: boolean;
    payoutDate: string | null;
}

export interface EnterpriseFinancialOverviewSummaryDto {
    totalDealRevenue: number;
    receivedFromAdmin: number;
    pendingPayouts: number;
    eligibleForPayout: number;
}

export interface EnterpriseFinancialOverviewResponseDto {
    items: EnterpriseFinancialOverviewItemDto[];
    summary: EnterpriseFinancialOverviewSummaryDto;
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}
