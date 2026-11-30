export interface MaintenanceStatusDto {
    enabled: boolean;
    message: string | null;
    updatedAt?: string;
}

export interface UpdateMaintenanceInputDto {
    enabled: boolean;
    message?: string | null;
    updatedBy?: string;
}
