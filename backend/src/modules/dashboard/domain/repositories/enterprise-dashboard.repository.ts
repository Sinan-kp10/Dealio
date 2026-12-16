import type { EnterpriseDashboardDataEntity } from "../entities/enterprise-dashboard.entity";

export interface IEnterpriseDashboardRepository {
  findEnterpriseIdByUserId(userId: string): Promise<string | null>;
  findDashboardData(enterpriseId: string, year?: number): Promise<EnterpriseDashboardDataEntity>;
}
