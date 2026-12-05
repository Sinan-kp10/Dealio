import { z } from "zod";

export const getPaymentIdSchema = z.object({
    paymentId: z.string().uuid("Invalid payment ID"),
});
