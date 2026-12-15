import { IUseCase } from "../../../../shared/application/base.usecase";
import { MaintenanceStatusDto } from "../dto/platform-settings.dto";
import { IMaintenanceCacheService } from "../interfaces/maintenance-cache.interface";
import { IPlatformSettingsRepository } from "../../domain/repositories/platform-settings.repository";
import { PlatformSettingsMapper } from "../mappers/platform-settings.mapper";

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

        const entity = await this.platformSettingsRepository.getMaintenanceStatus();
        const dto = PlatformSettingsMapper.toMaintenanceStatusDto(entity);
        await this.maintenanceCacheService.set(dto);
        return dto;
    }
}
