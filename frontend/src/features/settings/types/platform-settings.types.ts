export interface MaintenanceStatus {
    enabled: boolean;
    message: string | null;
    updatedAt?: string;
}

export interface UpdateMaintenancePayload {
    enabled: boolean;
    message: string | null;
}
