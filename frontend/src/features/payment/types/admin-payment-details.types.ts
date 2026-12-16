export interface AdminPaymentDetails {
    paymentId: string;
    transactionCode: string;
    paidAt: string;
    quotationCode: string;
    proposalCode: string;
    proposalStatus: string;
    customerId: string;
    enterpriseId: string;
    financials: {
        amountReceived: number;
        commissionRate: number;
        platformRevenue: number;
        enterprisePayable: number;
    };
    enterpriseBank: {
        accountHolderName: string;
        accountType: string;
        accountNumber: string;
        ifscCode: string;
        upiId: string | null;
    };
    payout: {
        payoutId: string;
        status: string;
        transferMethod: string | null;
        payoutReference: string | null;
        paidAt: string | null;
        receiptUrl: string | null;
    };
}

export interface RecordPayoutPayload {
    transferMethod: string;
    payoutReference: string;
    paidAt: string;
    image?: File | null;
}
