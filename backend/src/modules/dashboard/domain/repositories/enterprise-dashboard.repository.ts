import { EnterpriseDashboardRawDataDto } from "../../application/dto/enterprise-dashboard.dto";

export interface IEnterpriseDashboardRepository {
    findEnterpriseIdByUserId(userId: string): Promise<string | null>;
    findDashboardData(enterpriseId: string, year?: number): Promise<EnterpriseDashboardRawDataDto>;
}
