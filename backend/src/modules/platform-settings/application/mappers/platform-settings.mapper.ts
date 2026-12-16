import type {MaintenanceStatusEntity,PlatformSettingsEntity,} from "../../domain/entities/platform-settings.entity";
import type {MaintenanceStatusDto,PlatformSettingsDto,} from "../dto/platform-settings.dto";

export class PlatformSettingsMapper {
  static toMaintenanceStatusDto(entity: MaintenanceStatusEntity): MaintenanceStatusDto {
    return {
      enabled: entity.maintenanceEnabled,
      message: entity.maintenanceMessage,
      updatedAt: entity.updatedAt.toISOString(),
    };
  }

  static toPlatformSettingsDto(entity: PlatformSettingsEntity): PlatformSettingsDto {
    return {
      maintenanceEnabled: entity.maintenanceEnabled,
      maintenanceMessage: entity.maintenanceMessage,
      commissionRate: entity.commissionRate,
      updatedAt: entity.updatedAt.toISOString(),
    };
  }
}
