import { z } from "zod";

export const getCheckoutSchema = z.object({
    quotationId: z.string().uuid("Invalid quotation ID"),
});
