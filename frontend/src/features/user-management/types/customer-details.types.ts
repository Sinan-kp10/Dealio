import type { CustomerStatus } from "./user-management.types";

export interface CustomerDetailsQuotation {
    id: string;
    quotationCode: string;
    status: string;
    createdAt: string;
}

export interface CustomerDetailsPayment {
    id: string;
    transactionCode: string;
    amount: number;
    status: string;
    createdAt: string;
}

export interface CustomerDetails {
    id: string;
    name: string;
    email: string;
    avatarUrl: string | null;
    phone: string | null;
    isPhoneVerified: boolean;
    status: CustomerStatus;
    suspensionReason: string | null;
    createdAt: string;
    stats: {
        totalQuotationsRequested: number;
        totalQuotationsCompleted: number;
        totalPaidAmount: number;
    };
    recentQuotations: CustomerDetailsQuotation[];
    recentPayments: CustomerDetailsPayment[];
}
