export interface MaintenanceStatusDto {
    enabled: boolean;
    message: string | null;
    updatedAt: string;
}

export interface PlatformSettingsDto {
    maintenanceEnabled: boolean;
    maintenanceMessage: string | null;
    commissionRate: number;
    updatedAt: string;
}

export interface UpdatePlatformSettingsInputDto {
    maintenanceEnabled: boolean;
    maintenanceMessage?: string | null;
    commissionRate: number;
}
