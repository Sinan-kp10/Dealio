import type {ProposalComparisonDataDto,ProposalComparisonResultDto} from "../../application/dto/proposal-comparison.dto.js";

export interface IProposalComparisonService {
    execute(data: ProposalComparisonDataDto): Promise<ProposalComparisonResultDto>;
}