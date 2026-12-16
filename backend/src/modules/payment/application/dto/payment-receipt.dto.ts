export interface GetPaymentReceiptInputDto {
    paymentId: string;
    userId: string;
}

export interface PaymentReceiptDataDto {
    paymentId: string;
    customerId: string;
    transactionCode: string;
    status: string;
    amount: number;
    razorpayPaymentId: string | null;
    paidAt: string;
    quotationCode: string;
    proposalCode: string;
    itemName: string;
    quantity: number;
    unitPrice: number;
    proposalTotalAmount: number;
    enterpriseName: string;
    enterpriseEmail: string | null;
    customerName: string;
    customerEmail: string;
}

export interface PaymentReceiptFileDto {
    filename: string;
    buffer: Buffer;
}
