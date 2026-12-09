import { z } from "zod";

export const getEnterpriseDashboardSchema = z.object({
    year: z.coerce.number().int().min(2026).optional(),
});
