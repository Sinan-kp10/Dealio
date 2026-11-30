import { IUseCase } from "../../../../shared/application/base.usecase";
import { MaintenanceStatusDto } from "../dto/platform-settings.dto";
import { IMaintenanceCacheService } from "../interfaces/maintenance-cache.interface";
import { IPlatformSettingsRepository } from "../../domain/repositories/platform-settings.repository";

export class GetMaintenanceStatusUseCase implements IUseCase<void, MaintenanceStatusDto> {
    constructor(
        private readonly platformSettingsRepository: IPlatformSettingsRepository,
        private readonly maintenanceCacheService: IMaintenanceCacheService
    ) {}

    async execute(): Promise<MaintenanceStatusDto> {
        const cached = await this.maintenanceCacheService.get();
        if (cached) {
            return cached;
        }

        const settings = await this.platformSettingsRepository.getMaintenanceStatus();
        await this.maintenanceCacheService.set(settings);
        return settings;
    }
}
