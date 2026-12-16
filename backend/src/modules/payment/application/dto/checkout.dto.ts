export interface GetCheckoutInputDto {
    quotationId: string;
    userId: string;
}

export interface PaymentBasicDto {
    id: string;
    transactionCode: string;
    amount: number;
    status: string;
    quotationId: string;
    proposalId: string;
    customerId: string;
    enterpriseId: string;
}

export interface CheckoutSummaryDto {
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
