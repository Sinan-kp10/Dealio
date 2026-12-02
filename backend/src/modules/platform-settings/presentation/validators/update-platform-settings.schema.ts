import { z } from "zod";

export const updatePlatformSettingsSchema = z
    .object({
        maintenanceEnabled: z.boolean({
            message: "Maintenance enabled flag must be a boolean",
        }),
        maintenanceMessage: z
            .string({
                message: "Maintenance message must be a string",
            })
            .trim()
            .max(500, "Maintenance message cannot exceed 500 characters")
            .nullable()
            .optional(),
        commissionRate: z
            .number({
                message: "Commission rate must be a number",
            })
            .min(0, "Commission rate cannot be negative")
            .max(100, "Commission rate cannot exceed 100%"),
    })
    .refine(
        (data) =>
            !data.maintenanceEnabled ||
            Boolean(data.maintenanceMessage && data.maintenanceMessage.length > 0),
        {
            message: "Maintenance message is required when maintenance mode is enabled",
            path: ["maintenanceMessage"],
        }
    );
