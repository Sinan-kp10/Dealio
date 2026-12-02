export interface MaintenanceStatus {
    enabled: boolean;
    message: string | null;
    updatedAt: string;
}

export interface PlatformSettings {
    maintenanceEnabled: boolean;
    maintenanceMessage: string | null;
    commissionRate: number;
    updatedAt: string;
}

export interface UpdatePlatformSettingsPayload {
    maintenanceEnabled: boolean;
    maintenanceMessage: string | null;
    commissionRate: number;
}
