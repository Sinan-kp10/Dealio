import { z } from "zod";

export const getCustomerDetailsSchema = z.object({
    customerId: z.string().uuid("Invalid customer ID"),
});
