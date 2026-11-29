import { MaintenanceStatusDto } from "../dto/platform-settings.dto";

export interface IMaintenanceCacheService {
    get(): Promise<MaintenanceStatusDto | null>;
    set(status: MaintenanceStatusDto): Promise<void>;
}