import { GetMaintenanceStatusUseCase } from "../../application/use-cases/get-maintenance-status.use-case";
import { UpdateMaintenanceStatusUseCase } from "../../application/use-cases/update-maintenance-status.use-case";
import { PlatformSettingsController } from "../../presentation/controllers/platform-settings.controller";
import { RedisMaintenanceCacheService } from "../cache/redis-maintenance-cache.service";
import { PrismaPlatformSettingsRepository } from "../repositories/prisma-platform-settings.repository";

export const platformSettingsRepository = new PrismaPlatformSettingsRepository();
export const maintenanceCacheService = new RedisMaintenanceCacheService();

export const getMaintenanceStatusUseCase = new GetMaintenanceStatusUseCase(
    platformSettingsRepository,
    maintenanceCacheService
);

export const updateMaintenanceStatusUseCase = new UpdateMaintenanceStatusUseCase(
    platformSettingsRepository,
    maintenanceCacheService
);

export const platformSettingsController = new PlatformSettingsController(
    getMaintenanceStatusUseCase,
    updateMaintenanceStatusUseCase
);
