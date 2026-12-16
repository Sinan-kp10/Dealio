import { z } from "zod";

export const createPaymentSchema = z.object({
    quotationId: z.string().uuid("Invalid quotation ID"),
    amount: z.number({ message: "Amount must be a number" }).positive("Amount must be greater than 0"),
});