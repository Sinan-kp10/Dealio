import { z } from "zod";

export const platformSettingsSchema = z
    .object({
        commissionRate: z
            .string()
            .trim()
            .min(1, "Platform commission rate is required")
            .refine((val) => !Number.isNaN(Number(val)), "Commission rate must be a valid number")
            .refine((val) => Number(val) >= 0, "Commission rate cannot be negative")
            .refine((val) => Number(val) <= 80, "Commission rate cannot exceed 80%"),
        maintenanceEnabled: z.boolean(),
        maintenanceMessage: z
            .string()
            .max(500, "Maintenance message cannot exceed 500 characters"),
    })
    .refine(
        (data) => !data.maintenanceEnabled || data.maintenanceMessage.trim().length > 0,
        {
            message: "Maintenance message is required when maintenance mode is enabled",
            path: ["maintenanceMessage"],
        }
    );

export type PlatformSettingsFormData = z.infer<typeof platformSettingsSchema>;
