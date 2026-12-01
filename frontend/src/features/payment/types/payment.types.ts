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
