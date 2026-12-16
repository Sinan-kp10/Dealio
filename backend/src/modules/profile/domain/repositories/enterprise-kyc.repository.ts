import { IBaseRepository } from "../../../../shared/domian/base.repository";
import type {
  ActiveKycEntity,
  KycRequestEntity,
  SaveEnterpriseKycRequestData,
} from "../entities/enterprise-kyc.entity";
import type { EnterpriseUserEntity } from "../entities/enterprise-profile.entity";

export interface IEnterpriseKycRepository extends IBaseRepository<EnterpriseUserEntity> {
  findById(userId: string): Promise<EnterpriseUserEntity | null>;
  getKycDetails(enterpriseId: string): Promise<{ activeKyc: ActiveKycEntity | null; pendingRequest: KycRequestEntity | null }>;
  createKycRequest(enterpriseId: string, data: SaveEnterpriseKycRequestData): Promise<KycRequestEntity>;
}
