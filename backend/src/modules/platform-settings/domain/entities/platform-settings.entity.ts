export interface MaintenanceStatusEntity {
  maintenanceEnabled: boolean;
  maintenanceMessage: string | null;
  updatedAt: Date;
}

export interface PlatformSettingsEntity {
  commissionRate: number;
  maintenanceEnabled: boolean;
  maintenanceMessage: string | null;
  updatedAt: Date;
}

export interface UpdatePlatformSettingsData {
  commissionRate: number;
  maintenanceEnabled: boolean;
  maintenanceMessage?: string | null;
}
