import { z } from "zod";

export const getPaymentHistorySchema = z.object({
    page: z.coerce
        .number({ message: "Page must be a number" })
        .int("Page must be an integer")
        .min(1, "Page must be at least 1")
        .optional(),
    limit: z.coerce
        .number({ message: "Limit must be a number" })
        .int("Limit must be an integer")
        .min(1, "Limit must be at least 1")
        .max(50, "Limit cannot exceed 50")
        .optional(),
    search: z.string().trim().optional(),
    status: z.enum(["ALL", "PAID", "FAILED"]).optional(),
});
