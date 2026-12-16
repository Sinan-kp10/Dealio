export interface GatewayPaymentResult {
    id: string;
}

export interface IPaymentGateway {
    createPayment(amountInPaise: number, receipt: string): Promise<GatewayPaymentResult>;
    verifySignature(razorpayReferenceId: string,razorpayPaymentId: string,razorpaySignature: string): boolean;
}
