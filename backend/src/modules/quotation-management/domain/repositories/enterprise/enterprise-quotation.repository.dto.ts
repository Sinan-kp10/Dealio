import { IBaseRepository } from "../../../../../shared/domian/base.repository";
import type {
  AvailableQuotationDetailsEntity,
  AvailableQuotationListFiltersData,
  PaginatedAvailableQuotationsEntity,
} from "../../entities/enterprise/enterprise-quotation.entity";

export interface IEnterpriseQuotationRepository extends IBaseRepository<{ id: string } | null> {
  findEnterpriseIdByUserId(userId: string): Promise<string | null>;
  findAvailableQuotations(enterpriseId: string,filter: AvailableQuotationListFiltersData): Promise<PaginatedAvailableQuotationsEntity>;
  findQuotationDetails(enterpriseId: string, quotationId: string): Promise<AvailableQuotationDetailsEntity | null>;
  markNotInterested(enterpriseId: string, quotationId: string): Promise<void>;
}
