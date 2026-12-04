import { z } from "zod";

export const getEnterpriseDetailsSchema = z.object({
    enterpriseId: z.string().uuid("Invalid enterprise ID"),
});
