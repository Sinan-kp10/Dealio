import { IBaseRepository } from "../../../../../shared/domian/base.repository";
import type {
  EnterpriseAcceptedProposalDetailsEntity,
  EnterpriseAcceptedProposalListFiltersData,
  EnterpriseAcceptedProposalQuotationDetailsEntity,
  PaginatedEnterpriseAcceptedProposalsEntity,
} from "../../entities/enterprise/enterprise-accepted-proposal.entity";

export interface IEnterpriseAcceptedProposalRepository extends IBaseRepository<{ id: string } | null> {
  findEnterpriseIdByUserId(userId: string): Promise<string | null>;
  findAcceptedProposals(enterpriseId: string,filter: EnterpriseAcceptedProposalListFiltersData): Promise<PaginatedEnterpriseAcceptedProposalsEntity>;
  findAcceptedProposalDetails(enterpriseId: string,proposalId: string): Promise<EnterpriseAcceptedProposalDetailsEntity | null>;
  findAcceptedProposalQuotationDetails(enterpriseId: string,proposalId: string): Promise<EnterpriseAcceptedProposalQuotationDetailsEntity | null>;
  requestCompletion(enterpriseId: string, proposalId: string): Promise<void>;
}
