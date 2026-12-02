import { IUseCase } from "../../../../shared/application/base.usecase";
import { IPlatformSettingsRepository } from "../../domain/repositories/platform-settings.repository";
import { PlatformSettingsDto, UpdatePlatformSettingsInputDto } from "../dto/platform-settings.dto";
import { IMaintenanceCacheService } from "../interfaces/maintenance-cache.interface";

export class UpdatePlatformSettingsUseCase implements IUseCase<UpdatePlatformSettingsInputDto, PlatformSettingsDto> {
    constructor(
        private readonly platformSettingsRepository: IPlatformSettingsRepository,
        private readonly maintenanceCacheService: IMaintenanceCacheService
    ) {}

    execute = async (input: UpdatePlatformSettingsInputDto): Promise<PlatformSettingsDto> => {
        const updated = await this.platformSettingsRepository.updatePlatformSettings(input);

        await this.maintenanceCacheService.set({
            enabled: updated.maintenanceEnabled,
            message: updated.maintenanceMessage,
            updatedAt: updated.updatedAt,
        });

        return updated;
    };
}
