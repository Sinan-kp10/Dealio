import Razorpay from "razorpay";
import { env } from "../../../../config/env.js";
import { GatewayPaymentResult, IPaymentGateway} from "../../application/interfaces/payment-gateway.interface.js";

export class RazorpayGateway implements IPaymentGateway {
    private readonly razorpay: Razorpay;

    constructor() {
        this.razorpay = new Razorpay({
            key_id: env.razorpay.keyId,
            key_secret: env.razorpay.keySecret,
        });
    }

    async createPayment(amountInPaise: number, receipt: string): Promise<GatewayPaymentResult> {
        const order = await this.razorpay.orders.create({
            amount: amountInPaise,
            currency: "INR",
            receipt,
        });

        return { id: order.id };
    }
}
