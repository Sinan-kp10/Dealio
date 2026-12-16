import type {
  MaintenanceStatusEntity,
  PlatformSettingsEntity,
  UpdatePlatformSettingsData,
} from "../entities/platform-settings.entity";

export interface IPlatformSettingsRepository {
  getMaintenanceStatus(): Promise<MaintenanceStatusEntity>;
  getPlatformSettings(): Promise<PlatformSettingsEntity>;
  updatePlatformSettings(input: UpdatePlatformSettingsData): Promise<PlatformSettingsEntity>;
  getActiveEnterpriseUserIds(): Promise<string[]>;
}
