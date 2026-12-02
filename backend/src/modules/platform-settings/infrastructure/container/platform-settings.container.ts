import { notificationService } from "../../../notification/infrastructure/container/notification.container";
import { GetMaintenanceStatusUseCase } from "../../application/use-cases/get-maintenance-status.use-case";
import { GetPlatformSettingsUseCase } from "../../application/use-cases/get-platform-settings.use-case";
import { UpdatePlatformSettingsUseCase } from "../../application/use-cases/update-platform-settings.use-case";
import { PlatformSettingsController } from "../../presentation/controllers/platform-settings.controller";
import { RedisMaintenanceCacheService } from "../cache/redis-maintenance-cache.service";
import { PrismaPlatformSettingsRepository } from "../repositories/prisma-platform-settings.repository";

export const platformSettingsRepository = new PrismaPlatformSettingsRepository();
export const maintenanceCacheService = new RedisMaintenanceCacheService();

export const getMaintenanceStatusUseCase = new GetMaintenanceStatusUseCase(
    platformSettingsRepository,
    maintenanceCacheService
);

export const getPlatformSettingsUseCase = new GetPlatformSettingsUseCase(platformSettingsRepository);

export const updatePlatformSettingsUseCase = new UpdatePlatformSettingsUseCase(
    platformSettingsRepository,
    maintenanceCacheService,
    notificationService
);

export const platformSettingsController = new PlatformSettingsController(
    getMaintenanceStatusUseCase,
    getPlatformSettingsUseCase,
    updatePlatformSettingsUseCase
);
