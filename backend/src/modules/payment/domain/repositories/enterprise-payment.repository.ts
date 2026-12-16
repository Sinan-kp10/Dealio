import type {
  EnterpriseExportPdfQueryData,
  EnterpriseFinancialOverviewEntity,
  EnterpriseFinancialOverviewItemEntity,
  EnterpriseFinancialOverviewQueryData,
} from "../entities/enterprise-payment.entity";

export interface IEnterprisePaymentRepository {
  findEnterpriseIdByUserId(userId: string): Promise<string | null>;
  findFinancialOverview(enterpriseId: string,query: EnterpriseFinancialOverviewQueryData): Promise<EnterpriseFinancialOverviewEntity>;
  findFinancialOverviewForExport(enterpriseId: string,query: EnterpriseExportPdfQueryData): Promise<EnterpriseFinancialOverviewItemEntity[]>;
}
