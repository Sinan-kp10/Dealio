import { z } from "zod";

export const failPaymentSchema = z.object({
    razorpayReferenceId: z
        .string({ message: "Razorpay reference ID is required" })
        .trim()
        .min(1, "Razorpay reference ID is required"),
    razorpayPaymentId: z
        .string()
        .trim()
        .min(1, "Razorpay payment ID cannot be empty")
        .optional(),
});
