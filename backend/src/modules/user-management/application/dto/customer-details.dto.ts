export interface CustomerDetailsQuotationDto {
    id: string;
    quotationCode: string;
    status: string;
    createdAt: string;
}

export interface CustomerDetailsPaymentDto {
    id: string;
    transactionCode: string;
    amount: number;
    status: string;
    createdAt: string;
}

export interface CustomerDetailsResponseDto {
    id: string;
    name: string;
    email: string;
    avatarUrl: string | null;
    phone: string | null;
    isPhoneVerified: boolean;
    status: "ACTIVE" | "SUSPENDED";
    suspensionReason: string | null;
    createdAt: string;
    stats: {
        totalQuotationsRequested: number;
        totalQuotationsCompleted: number;
        totalPaidAmount: number;
    };
    recentQuotations: CustomerDetailsQuotationDto[];
    recentPayments: CustomerDetailsPaymentDto[];
}
