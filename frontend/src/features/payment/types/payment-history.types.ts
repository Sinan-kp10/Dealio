export type PaymentHistoryFilterStatus = "PAID" | "FAILED";

export interface CustomerPaymentHistoryQuery {
    page?: number;
    limit?: number;
    search?: string;
    status?: "ALL" | PaymentHistoryFilterStatus;
}

export interface PaymentHistoryItem {
    paymentId: string;
    transactionCode: string;
    quotationId: string;
    quotationCode: string;
    proposalId: string;
    proposalCode: string;
    enterpriseName: string;
    amount: number;
    proposalTotalAmount: number;
    status: PaymentHistoryFilterStatus;
    paidAt: string | null;
    createdAt: string;
}

export interface PaymentHistorySummary {
    totalPayments: number;
    completedPayments: number;
    failedPayments: number;
    totalSpent: number;
}

export interface CustomerPaymentHistoryResponse {
    items: PaymentHistoryItem[];
    summary: PaymentHistorySummary;
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}
