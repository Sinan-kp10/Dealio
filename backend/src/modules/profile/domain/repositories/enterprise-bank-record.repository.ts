import { IBaseRepository } from "../../../../shared/domian/base.repository";
import type {ActiveBankRecordEntity,BankRecordRequestEntity,SaveEnterpriseBankRecordRequestData} from "../entities/enterprise-bank-record.entity";
import type { EnterpriseUserEntity } from "../entities/enterprise-profile.entity";

export interface IEnterprisBankRecordRepository extends IBaseRepository<EnterpriseUserEntity> {
  findById(userId: string): Promise<EnterpriseUserEntity | null>;
  getBankRecord(enterpriseId: string): Promise<{ activeBankRecord: ActiveBankRecordEntity | null; pendingRequest: BankRecordRequestEntity | null }>;
  createBankRecordRequest(enterpriseId: string,data: SaveEnterpriseBankRecordRequestData): Promise<BankRecordRequestEntity>;
}
