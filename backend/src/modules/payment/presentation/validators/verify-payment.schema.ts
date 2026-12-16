import { z } from "zod";

export const verifyPaymentSchema = z.object({
    razorpayReferenceId: z
        .string({ message: "Razorpay reference ID is required" })
        .trim()
        .min(1, "Razorpay reference ID is required"),
    razorpayPaymentId: z
        .string({ message: "Razorpay payment ID is required" })
        .trim()
        .min(1, "Razorpay payment ID is required"),
    razorpaySignature: z
        .string({ message: "Razorpay signature is required" })
        .trim()
        .min(1, "Razorpay signature is required"),
});
