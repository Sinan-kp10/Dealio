export type AdminPayoutFilterStatus = "PENDING" | "PAID";

export interface AdminPaymentListQuery {
    page?: number;
    limit?: number;
    search?: string;
    status?: "ALL" | AdminPayoutFilterStatus;
    fromDate?: string;
    toDate?: string;
}

export interface AdminPaymentListItem {
    payoutId: string;
    paymentId: string;
    transactionCode: string;
    customerName: string;
    customerEmail: string;
    proposalCode: string;
    quotationCode: string;
    amount: number;
    enterprisePayable: number;
    platformRevenue: number;
    commissionRate: number;
    payoutStatus: AdminPayoutFilterStatus;
    isPayoutEligible: boolean;
    createdAt: string;
}

export interface AdminPaymentSummary {
    totalCollected: number;
    paidToEnterprises: number;
    pendingPayouts: number;
    platformRevenue: number;
}

export interface AdminPaymentListResponse {
    items: AdminPaymentListItem[];
    summary: AdminPaymentSummary;
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}
