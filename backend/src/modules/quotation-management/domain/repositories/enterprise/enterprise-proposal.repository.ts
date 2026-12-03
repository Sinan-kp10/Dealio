import { IBaseRepository } from "../../../../../shared/domian/base.repository";
import {
    CreateProposalInputDto,
    ProposalWithQuotationInfoDto,
    QuotationBasicInfoDto,
} from "../../../application/dto/enterprise/enterprise-proposal.dto";

export interface IEnterpriseProposalRepository extends IBaseRepository<ProposalWithQuotationInfoDto | null> {
    findEnterpriseIdByUserId(userId: string): Promise<string | null>;
    findQuotationById(quotationId: string): Promise<QuotationBasicInfoDto | null>;
    findProposalByQuotationAndEnterprise(quotationId: string, enterpriseId: string): Promise<{ id: string } | null>;
    createEnterpriseProposal(enterpriseId: string, data: CreateProposalInputDto, totalAmount: number, proposalCode: string): Promise<void>;
    withdrawProposal(proposalId: string, enterpriseId: string): Promise<void>;
}