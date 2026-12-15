import { IBaseRepository } from "../../../../../shared/domian/base.repository";
import type {
  CreateProposalData,
  ProposalWithQuotationInfoEntity,
  QuotationBasicInfoEntity,
} from "../../entities/enterprise/enterprise-proposal.entity";

export interface IEnterpriseProposalRepository extends IBaseRepository<ProposalWithQuotationInfoEntity | null> {
  findEnterpriseIdByUserId(userId: string): Promise<string | null>;
  findQuotationById(quotationId: string): Promise<QuotationBasicInfoEntity | null>;
  findProposalByQuotationAndEnterprise(quotationId: string, enterpriseId: string): Promise<{ id: string } | null>;
  createEnterpriseProposal(enterpriseId: string,data: CreateProposalData,totalAmount: number,proposalCode: string): Promise<void>;
  withdrawProposal(proposalId: string, enterpriseId: string): Promise<void>;
}
