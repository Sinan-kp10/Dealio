export interface CreatePaymentInputDto {
    quotationId: string;
    userId: string;
    amount: number;
}

export interface CreatePaymentRecordDto {
    transactionCode: string;
    quotationId: string;
    proposalId: string;
    customerId: string;
    enterpriseId: string;
    amount: number;
    razorpayReferenceId: string;
}

export interface CreatePaymentResponseDto {
    paymentId: string;
    transactionCode: string;
    razorpayReferenceId: string;
    amountInPaise: number;
    currency: "INR";
    keyId: string;
}
