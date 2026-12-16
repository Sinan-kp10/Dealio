import { IBaseRepository } from "../../../../../shared/domian/base.repository";
import type {
  GetReceivedProposalsQueryData,
  PaginatedCustomerReceivedProposalsEntity,
  ProposalComparisonDataEntity,
  ReceivedProposalDetailsEntity,
  ReceivedProposalWithQuotationEntity,
} from "../../entities/customer/customer-proposal.entity";

export interface ICustomerProposalRepository
  extends IBaseRepository<ReceivedProposalWithQuotationEntity | null> {
  findProposalsByQuotationId(quotationId: string,userId: string,query: GetReceivedProposalsQueryData): Promise<PaginatedCustomerReceivedProposalsEntity>;
  findReceivedProposalDetails(proposalId: string,quotationId: string,userId: string): Promise<ReceivedProposalDetailsEntity | null>;
  acceptReceivedProposal(proposalId: string,quotationId: string,enterpriseId: string): Promise<string | null>;
  findProposalComparisonData(quotationId: string,userId: string): Promise<ProposalComparisonDataEntity | null>;
}
