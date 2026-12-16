import { z } from "zod";

export const recordPayoutSchema = z.object({
    transferMethod: z.enum(["IMPS", "NEFT", "RTGS", "UPI"], {
        message: "Invalid transfer method",
    }),
    payoutReference: z
        .string()
        .trim()
        .toUpperCase()
        .min(8, "UTR / Reference number must be at least 8 characters")
        .max(30, "UTR / Reference number must not exceed 30 characters")
        .regex(/^[A-Z0-9]+$/, "UTR / Reference number must contain only uppercase letters and numbers"),
    paidAt: z.coerce.date({
        message: "Invalid transfer date",
    }),
});
