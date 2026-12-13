import type { IUseCase } from "../../../../../shared/application/base.usecase";
import { NotFoundError } from "../../../../../shared/errors/app-error";
import type { CompareQuotationProposalsInputDto } from "../../dto/customer/customer-received-proposal.dto";
import { IProposalComparisonService } from "../../../../ai/domain/services/proposal-comparison.service";
import { ICustomerProposalRepository } from "../../../domain/repositories/customer/customer-proposal.repository";
import { CompareQuotationProposalsResultDto } from "../../dto/customer/proposal-comparison.dto";

export class CompareQuotationProposalsUseCase implements IUseCase<CompareQuotationProposalsInputDto, CompareQuotationProposalsResultDto> {
    constructor(
        private readonly customerProposalRepository: ICustomerProposalRepository,
        private readonly proposalComparisonService: IProposalComparisonService
    ) {}

    execute = async ({ quotationId, userId }: CompareQuotationProposalsInputDto) : Promise<CompareQuotationProposalsResultDto> => {
        const comparisonData =  await this.customerProposalRepository.findProposalComparisonData(quotationId,userId);

        if (!comparisonData) {
            throw new NotFoundError("Quotation not found or not eligible for comparison");
        }

        if (comparisonData.proposals.length === 0) {
            throw new NotFoundError("No pending proposals available for comparison");
        }

        const result = await this.proposalComparisonService.execute(comparisonData);

        return {
            recommendedProposalId: result.recommendedProposalId,
            explanation: result.explanation,
        };
    };
}