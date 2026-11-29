export interface MaintenanceStatusDto {
    enabled: boolean;
    message: string;
    updatedAt?: string;
}

export interface UpdateMaintenanceInputDto {
    enabled: boolean;
    message: string;
    updatedBy?: string;
}
