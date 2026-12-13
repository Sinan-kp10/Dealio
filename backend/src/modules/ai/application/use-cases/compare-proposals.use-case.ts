import { BadGatewayError } from "../../../../shared/errors/app-error.js";
import type { IAiProvider } from "../interfaces/ai-provider.interface.js";
import type {ProposalComparisonDataDto,ProposalComparisonResultDto} from "../dto/proposal-comparison.dto.js";
import { PROPOSAL_COMPARISON_PROMPT } from "../prompts/proposal-comparison/proposal-comparison.prompt.js";
import { IProposalComparisonService } from "../../domain/services/proposal-comparison.service.js";

export class CompareProposalsUseCase implements IProposalComparisonService {
    constructor(private readonly aiProvider: IAiProvider) {}

    execute = async (data: ProposalComparisonDataDto): Promise<ProposalComparisonResultDto> => {
        const response = await this.aiProvider.generateResponse(
            
            [{ type: "user", content: JSON.stringify(data) }],
            PROPOSAL_COMPARISON_PROMPT,
            [],
        );

        if (!response.text) {
            throw new BadGatewayError("AI returned an empty proposal comparison.");
        }

        let result: ProposalComparisonResultDto;

        try {
            result = JSON.parse(response.text);
        } catch {
            throw new BadGatewayError("AI returned an invalid proposal comparison response.");
        }

        if (
            (result.recommendedProposalId !== null &&
                !data.proposals.some((proposal) => proposal.id === result.recommendedProposalId)) ||
            typeof result.explanation !== "string"
        ) {
            throw new BadGatewayError("AI returned an invalid proposal comparison response.");
        }

        return result;
    };
}