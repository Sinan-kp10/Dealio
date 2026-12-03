export type PaymentHistoryFilterStatus = "PAID" | "FAILED";

export interface CustomerPaymentHistoryQueryDto {
    customerId: string;
    page: number;
    limit: number;
    search?: string;
    status?: PaymentHistoryFilterStatus;
}

export interface PaymentHistoryItemDto {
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

export interface PaymentHistorySummaryDto {
    totalPayments: number;
    completedPayments: number;
    failedPayments: number;
    totalSpent: number;
}

export interface CustomerPaymentHistoryResponseDto {
    items: PaymentHistoryItemDto[];
    summary: PaymentHistorySummaryDto;
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}
