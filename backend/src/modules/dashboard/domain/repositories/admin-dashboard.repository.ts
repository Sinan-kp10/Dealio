import { AdminDashboardRawDataDto } from "../../application/dto/admin-dashboard.dto";

export interface IAdminDashboardRepository {
    findDashboardData(year?: number): Promise<AdminDashboardRawDataDto>;
}
