import { z } from "zod";

const datePattern = /^\d{4}-\d{2}-\d{2}$/;

export const getAdminPaymentsSchema = z.object({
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
    status: z.enum(["ALL", "PENDING", "PAID"]).optional(),
    fromDate: z.string().regex(datePattern, "Invalid fromDate format (YYYY-MM-DD)").optional(),
    toDate: z.string().regex(datePattern, "Invalid toDate format (YYYY-MM-DD)").optional(),
});
