import { MaintenanceStatusDto, UpdateMaintenanceInputDto } from "../../application/dto/platform-settings.dto";

export interface IPlatformSettingsRepository {
    getMaintenanceStatus(): Promise<MaintenanceStatusDto>;
    updateMaintenanceStatus(input: UpdateMaintenanceInputDto): Promise<MaintenanceStatusDto>;
}
