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

export interface VerifyPaymentInputDto {
    userId: string;
    razorpayReferenceId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;
}

export interface MarkPaymentPaidDto {
    paymentId: string;
    quotationId: string;
    proposalId: string;
    enterpriseId: string;
    amount: number;
    commissionRate: number;
    platformRevenue: number;
    enterprisePayable: number;
    razorpayPaymentId: string;
    razorpaySignature: string;
}

export interface VerifyPaymentResponseDto {
    paymentId: string;
    transactionCode: string;
    quotationCode: string;
    proposalCode: string;
    status: string;
    amount: number;
    paidAt: string;
}

export interface FailPaymentInputDto {
    userId: string;
    razorpayReferenceId: string;
    razorpayPaymentId?: string;
}

export interface FailPaymentResponseDto {
    paymentId: string;
    transactionCode: string;
    quotationId: string;
    quotationCode: string;
    proposalCode: string;
    status: string;
    amount: number;
}

export interface PaymentNotificationContextDto {
    customerName: string;
    enterpriseName: string;
    enterpriseUserId: string;
    adminUserId: string;
}
