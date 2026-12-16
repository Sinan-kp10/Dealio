export interface RecordPayoutDto {
    paymentId: string;
    transferMethod: "IMPS" | "NEFT" | "RTGS" | "UPI";
    payoutReference: string;
    paidAt: Date;
    file?: {
        buffer: Buffer;
        mimetype: string;
    };
}

export interface RecordPayoutRepositoryDto {
    paymentId: string;
    transferMethod: string;
    payoutReference: string;
    paidAt: Date;
    receiptKey?: string | null;
}
