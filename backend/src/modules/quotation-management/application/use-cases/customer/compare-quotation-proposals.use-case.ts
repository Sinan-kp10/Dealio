import { NotFoundError } from "../../../../../shared/errors/app-error";
import { IProposalComparisonService } from "../../../../ai/domain/services/proposal-comparison.service";
import { ICustomerProposalRepository } from "../../../domain/repositories/customer/customer-proposal.repository";

export class CompareQuotationProposalsUseCase {
    constructor(
        private readonly customerProposalRepository: ICustomerProposalRepository,
        private readonly proposalComparisonService: IProposalComparisonService
    ) {}

    execute = async (quotationId: string, userId: string) => {
        const comparisonData =  await this.customerProposalRepository.findProposalComparisonData(quotationId,userId);

        if (!comparisonData) {
            throw new NotFoundError("Quotation not found or not eligible for comparison");
        }

        if (comparisonData.proposals.length === 0) {
            throw new NotFoundError("No pending proposals available for comparison");
        }

        const result = await this.proposalComparisonService.execute(comparisonData);

        const recommendedProposal = comparisonData.proposals.find((proposal) => proposal.id === result.recommendedProposalId);

        if (!recommendedProposal) {
            throw new NotFoundError("Not found recommended Proposal ID");
        }

        return {
            recommendedProposal,
            explanation: result.explanation,
        };
    };
}