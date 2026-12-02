import {MaintenanceStatusDto,PlatformSettingsDto,UpdatePlatformSettingsInputDto,} from "../../application/dto/platform-settings.dto";

export interface IPlatformSettingsRepository {
    getMaintenanceStatus(): Promise<MaintenanceStatusDto>;
    getPlatformSettings(): Promise<PlatformSettingsDto>;
    updatePlatformSettings(input: UpdatePlatformSettingsInputDto): Promise<PlatformSettingsDto>;
    getActiveEnterpriseUserIds(): Promise<string[]>;
}
