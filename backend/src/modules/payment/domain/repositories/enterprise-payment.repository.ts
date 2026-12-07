import { EnterpriseExportPdfQueryDto } from "../../application/dto/enterprise-export-pdf.dto";
import { EnterpriseFinancialOverviewItemDto, EnterpriseFinancialOverviewQueryDto, EnterpriseFinancialOverviewResponseDto } from "../../application/dto/enterprise-financial-overview.dto";

export interface IEnterprisePaymentRepository {
    findEnterpriseIdByUserId(userId: string): Promise<string | null>;
    findFinancialOverview(enterpriseId: string, query: EnterpriseFinancialOverviewQueryDto): Promise<EnterpriseFinancialOverviewResponseDto>;
    findFinancialOverviewForExport(enterpriseId: string, query: EnterpriseExportPdfQueryDto): Promise<EnterpriseFinancialOverviewItemDto[]>;
}
