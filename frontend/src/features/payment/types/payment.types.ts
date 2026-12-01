export interface CheckoutSummary {
    quotationId: string;
    customerId: string;
    proposalId: string;
    enterpriseId: string;
    enterpriseName: string;
    itemName: string;
    quantity: number;
    unitPrice: number;
    totalAmount: number;
}

export interface CreatePaymentPayload {
    quotationId: string;
    amount: number;
}

export interface CreatePaymentResponse {
    paymentId: string;
    transactionCode: string;
    razorpayReferenceId: string;
    amountInPaise: number;
    currency: "INR";
    keyId: string;
}

export interface VerifyPaymentPayload {
    razorpayReferenceId: string;
    razorpayPaymentId: string;
    razorpaySignature: string;
}

export interface VerifyPaymentResponse {
    paymentId: string;
    transactionCode: string;
    quotationCode: string;
    proposalCode: string;
    status: string;
    amount: number;
    paidAt: string;
}

export interface FailPaymentPayload {
    razorpayReferenceId: string;
    razorpayPaymentId?: string;
}

export interface FailPaymentResponse {
    paymentId: string;
    transactionCode: string;
    quotationId: string;
    quotationCode: string;
    proposalCode: string;
    status: string;
    amount: number;
}
