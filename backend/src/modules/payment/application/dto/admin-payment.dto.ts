export type AdminPayoutFilterStatus = "PENDING" | "PAID";

export interface AdminPaymentListQueryDto {
    page: number;
    limit: number;
    search?: string;
    status?: AdminPayoutFilterStatus;
    fromDate?: string;
    toDate?: string;
}

export interface AdminPaymentExportQueryDto {
    search?: string;
    status?: AdminPayoutFilterStatus;
    fromDate?: string;
    toDate?: string;
}

export interface AdminPaymentExportFileDto {
    filename: string;
    buffer: Buffer;
}

export interface AdminPaymentListItemDto {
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

export interface AdminPaymentSummaryDto {
    totalCollected: number;
    paidToEnterprises: number;
    pendingPayouts: number;
    platformRevenue: number;
}

export interface AdminPaymentListResponseDto {
    items: AdminPaymentListItemDto[];
    summary: AdminPaymentSummaryDto;
    pagination: {
        total: number;
        page: number;
        limit: number;
        totalPages: number;
    };
}
