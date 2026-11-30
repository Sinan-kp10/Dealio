import { IUseCase } from "../../../../shared/application/base.usecase";
import { MaintenanceStatusDto, UpdateMaintenanceInputDto } from "../dto/platform-settings.dto";
import { IMaintenanceCacheService } from "../interfaces/maintenance-cache.interface";
import { IPlatformSettingsRepository } from "../../domain/repositories/platform-settings.repository";

export class UpdateMaintenanceStatusUseCase implements IUseCase<UpdateMaintenanceInputDto, MaintenanceStatusDto>{
    constructor(
        private readonly platformSettingsRepository: IPlatformSettingsRepository,
        private readonly maintenanceCacheService: IMaintenanceCacheService
    ) {}

    async execute(input: UpdateMaintenanceInputDto): Promise<MaintenanceStatusDto> {
        const updated = await this.platformSettingsRepository.updateMaintenanceStatus(input);
        await this.maintenanceCacheService.set(updated);
        return updated;
    }
}
