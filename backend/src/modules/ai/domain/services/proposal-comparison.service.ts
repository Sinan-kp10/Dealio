import { ProposalComparisonDataDto } from "../../../quotation-management/application/dto/customer/proposal-comparison.dto";

export interface IProposalComparisonService {
    execute(data: ProposalComparisonDataDto): Promise<{recommendedProposalId: string; explanation: string}>;
}