import { createHmac, timingSafeEqual } from "node:crypto";
import Razorpay from "razorpay";
import { env } from "../../../../config/env.js";
import {GatewayPaymentResult,IPaymentGateway} from "../../application/interfaces/payment-gateway.interface.js";

export class RazorpayGateway implements IPaymentGateway {
    private readonly razorpay: Razorpay;

    constructor() {
        this.razorpay = new Razorpay({
            key_id: env.razorpay.keyId,
            key_secret: env.razorpay.keySecret,
        });
    }

    async createPayment(amountInPaise: number, receipt: string): Promise<GatewayPaymentResult> {
        const result = await this.razorpay.orders.create({
            amount: amountInPaise,
            currency: "INR",
            receipt,
        });

        return { id: result.id };
    }

    verifySignature(razorpayReferenceId: string,razorpayPaymentId: string,razorpaySignature: string): boolean {
        
        const expectedSignature = createHmac("sha256", env.razorpay.keySecret)
            .update(`${razorpayReferenceId}|${razorpayPaymentId}`)
            .digest("hex");

        const expectedBuffer = Buffer.from(expectedSignature, "utf8");
        const actualBuffer = Buffer.from(razorpaySignature, "utf8");

        if (expectedBuffer.length !== actualBuffer.length) {
            return false;
        }

        return timingSafeEqual(expectedBuffer, actualBuffer);
    }
}
