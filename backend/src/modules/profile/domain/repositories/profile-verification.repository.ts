import { IBaseRepository } from "../../../../shared/domian/base.repository.js";
import type { EnterpriseUserEntity } from "../entities/enterprise-profile.entity.js";
import type {
  EnterpriseApprovalDetailsEntity,
  PaginatedPendingEnterprisesEntity,
  PendingEnterpriseFiltersData,
} from "../entities/profile-verification.entity.js";

export interface IProfileVerficationRepository extends IBaseRepository<EnterpriseUserEntity | null> {
  pendingEnterprises(filters: PendingEnterpriseFiltersData): Promise<PaginatedPendingEnterprisesEntity>;
  getEnterpriseApprovalDetails(enterpriseId: string): Promise<EnterpriseApprovalDetailsEntity | null>;
  VerfyEnterpriseKyc(enterpriseId: string): Promise<string | null>;
  rejectEnterpriseKyc(enterpriseId: string, reason: string): Promise<string | null>;
  verifyEnterpriseBankRecord(enterpriseId: string): Promise<string | null>;
  rejectEnterpriseBankRecord(enterpriseId: string, reason: string): Promise<string | null>;
}
