import { IUseCase } from "../../../../shared/application/base.usecase";
import { INotificationService } from "../../../../shared/interfaces/INotificationService";
import { IPlatformSettingsRepository } from "../../domain/repositories/platform-settings.repository";
import { PlatformSettingsDto, UpdatePlatformSettingsInputDto } from "../dto/platform-settings.dto";
import { IMaintenanceCacheService } from "../interfaces/maintenance-cache.interface";
import { PlatformSettingsMapper } from "../mappers/platform-settings.mapper";

export class UpdatePlatformSettingsUseCase implements IUseCase<UpdatePlatformSettingsInputDto, PlatformSettingsDto> {
    constructor(
        private readonly platformSettingsRepository: IPlatformSettingsRepository,
        private readonly maintenanceCacheService: IMaintenanceCacheService,
        private readonly notificationService: INotificationService
    ) {}

    execute = async (input: UpdatePlatformSettingsInputDto): Promise<PlatformSettingsDto> => {
        const current = await this.platformSettingsRepository.getPlatformSettings();
        const updated = await this.platformSettingsRepository.updatePlatformSettings(input);

        const dto = PlatformSettingsMapper.toPlatformSettingsDto(updated);

        await this.maintenanceCacheService.set({
            enabled: dto.maintenanceEnabled,
            message: dto.maintenanceMessage,
            updatedAt: dto.updatedAt,
        });

        if (current.commissionRate !== updated.commissionRate) {
            await this.notifyEnterprises(updated.commissionRate);
        }

        return dto;
    };

    private notifyEnterprises = async (commissionRate: number): Promise<void> => {
        try {
            const enterpriseUserIds =
                await this.platformSettingsRepository.getActiveEnterpriseUserIds();

            await Promise.all(
                enterpriseUserIds.map((userId) =>
                    this.notificationService.send({
                        userId,
                        type: "COMMISSION_RATE_UPDATED",
                        title: "Platform Fee Policy Update",
                        message: `Dealio's platform commission rate has been updated to ${commissionRate.toFixed(2)}%, applicable to all future transactions.`,
                    })
                )
            );
        } catch(error){
            console.error("Failed to notify enterprises for commission rate update:",error);
        }
    };
}
