import { z } from "zod";

export const respondQuotationCompletionSchema = z
    .object({
        action: z.enum(["ACCEPT", "REJECT"], {
            message: "Invalid action",
        }),
        reason: z.string().trim().max(500, "Reason is too long").optional(),
    })
    .refine((data) => data.action !== "REJECT" || (data.reason && data.reason.length > 0), {
        message: "Rejection reason is required",
        path: ["reason"],
    });
