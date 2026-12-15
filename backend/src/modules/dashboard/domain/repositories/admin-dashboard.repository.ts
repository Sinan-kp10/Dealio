import type { AdminDashboardDataEntity } from "../entities/admin-dashboard.entity";

export interface IAdminDashboardRepository {
  findDashboardData(year?: number): Promise<AdminDashboardDataEntity>;
}
