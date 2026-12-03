import { z } from "zod";

export const getPaymentReceiptSchema = z.object({
    paymentId: z.string().uuid("Invalid payment ID"),
});
