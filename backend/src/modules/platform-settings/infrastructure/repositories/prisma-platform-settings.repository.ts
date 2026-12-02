import { prisma } from "../../../../infrastructure/database/prisma/prisma-client";
import {
    MaintenanceStatusDto,
    PlatformSettingsDto,
    UpdatePlatformSettingsInputDto,
} from "../../application/dto/platform-settings.dto";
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

    getPlatformSettings = async (): Promise<PlatformSettingsDto> => {
        const settings = await prisma.platform_settings.findFirstOrThrow({
            orderBy: { created_at: "asc" },
            select: {
                maintenance_enabled: true,
                maintenance_message: true,
                commission_rate: true,
                updated_at: true,
            },
        });

        return {
            maintenanceEnabled: settings.maintenance_enabled,
            maintenanceMessage: settings.maintenance_message,
            commissionRate: Number(settings.commission_rate),
            updatedAt: settings.updated_at.toISOString(),
        };
    };

    updatePlatformSettings = async (input: UpdatePlatformSettingsInputDto): Promise<PlatformSettingsDto> => {
        const settings = await prisma.platform_settings.findFirstOrThrow({
            orderBy: { created_at: "asc" },
            select: { id: true },
        });

        const updated = await prisma.platform_settings.update({
            where: { id: settings.id },
            data: {
                maintenance_enabled: input.maintenanceEnabled,
                maintenance_message: input.maintenanceEnabled ? input.maintenanceMessage : null,
                commission_rate: input.commissionRate,
            },
            select: {
                maintenance_enabled: true,
                maintenance_message: true,
                commission_rate: true,
                updated_at: true,
            },
        });

        return {
            maintenanceEnabled: updated.maintenance_enabled,
            maintenanceMessage: updated.maintenance_message,
            commissionRate: Number(updated.commission_rate),
            updatedAt: updated.updated_at.toISOString(),
        };
    };

    getActiveEnterpriseUserIds = async (): Promise<string[]> => {
        const users = await prisma.users.findMany({
            where: { role: "ENTERPRISE_MANAGER", status: "ACTIVE" },
            select: { id: true },
        });

        return users.map((user) => user.id);
    };
}
