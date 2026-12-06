import { EnterpriseFinancialOverviewQueryDto, EnterpriseFinancialOverviewResponseDto,} from "../../application/dto/enterprise-financial-overview.dto";

export interface IEnterprisePaymentRepository {
    findEnterpriseIdByUserId(userId: string): Promise<string | null>;
    findFinancialOverview(enterpriseId: string,query: EnterpriseFinancialOverviewQueryDto): Promise<EnterpriseFinancialOverviewResponseDto>;
}
