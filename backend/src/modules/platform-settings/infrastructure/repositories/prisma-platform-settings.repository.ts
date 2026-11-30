import { prisma } from "../../../../infrastructure/database/prisma/prisma-client";
import { MaintenanceStatusDto, UpdateMaintenanceInputDto } from "../../application/dto/platform-settings.dto";
import { IPlatformSettingsRepository } from "../../domain/repositories/platform-settings.repository";

export class PrismaPlatformSettingsRepository implements IPlatformSettingsRepository {
    getMaintenanceStatus = async (): Promise<MaintenanceStatusDto> => {
        const settings = await prisma.platform_settings.findFirstOrThrow({
            orderBy: { created_at: "asc" },
            select: {
                maintenance_enabled: true,
                maintenance_message: true,
                updated_at: true,
            },
        });

        return {
            enabled: settings.maintenance_enabled,
            message: settings.maintenance_message,
            updatedAt: settings.updated_at.toISOString(),
        };
    };

    updateMaintenanceStatus = async (input: UpdateMaintenanceInputDto): Promise<MaintenanceStatusDto> => {
        const settings = await prisma.platform_settings.findFirstOrThrow({
            orderBy: { created_at: "asc" },
            select: { id: true },
        });

        const updated = await prisma.platform_settings.update({
            where: { id: settings.id },
            data: {
                maintenance_enabled: input.enabled,
                maintenance_message: input.enabled ? input.message : null,
                updated_by: input.updatedBy ?? null,
            },
            select: {
                maintenance_enabled: true,
                maintenance_message: true,
                updated_at: true,
            },
        });

        return {
            enabled: updated.maintenance_enabled,
            message: updated.maintenance_message,
            updatedAt: updated.updated_at.toISOString(),
        };
    };
}
