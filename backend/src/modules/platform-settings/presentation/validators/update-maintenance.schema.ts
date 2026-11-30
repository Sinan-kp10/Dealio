import { z } from "zod";

export const updateMaintenanceSchema = z
    .object({
        enabled: z.boolean({
            message: "Maintenance enabled flag must be a boolean",
        }),
        message: z
            .string({
                message: "Maintenance message must be a string",
            })
            .trim()
            .max(500, "Maintenance message cannot exceed 500 characters")
            .nullable()
            .optional(),
    })
    .refine((data) => !data.enabled || Boolean(data.message && data.message.length > 0), {
        message: "Maintenance message is required when maintenance mode is enabled",
        path: ["message"],
    });
