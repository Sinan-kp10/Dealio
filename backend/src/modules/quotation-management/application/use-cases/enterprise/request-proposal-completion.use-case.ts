import { IUseCase } from "../../../../../shared/application/base.usecase";
import { BadRequestError, NotFoundError } from "../../../../../shared/errors/app-error";
import { INotificationService } from "../../../../../shared/interfaces/INotificationService";
import { IEnterpriseAcceptedProposalRepository } from "../../../domain/repositories/enterprise/enterprise-accepted-proposal.repository";
import { RequestProposalCompletionDto } from "../../dto/enterprise/enterprise-accepted-proposal-details.dto";

export class RequestProposalCompletionUseCase implements IUseCase<RequestProposalCompletionDto, void> {
  constructor(
    private readonly enterpriseAcceptedProposalRepository: IEnterpriseAcceptedProposalRepository,
    private readonly notificationService: INotificationService
  ) {}

  execute = async (input: RequestProposalCompletionDto): Promise<void> => {
    const enterpriseId = await this.enterpriseAcceptedProposalRepository.findEnterpriseIdByUserId(input.userId);
    if (!enterpriseId) {
      throw new NotFoundError("Enterprise not found");
    }

    const details = await this.enterpriseAcceptedProposalRepository.findAcceptedProposalDetails(
      enterpriseId,
      input.proposalId
    );
    if (!details) {
      throw new NotFoundError("Accepted proposal not found");
    }

    if (details.status === "COMPLETED") {
      throw new BadRequestError("Proposal is already completed");
    }

    if (details.status !== "PAID") {
      throw new BadRequestError("Completion can only be requested after customer payment");
    }

    if (details.completionRequestedAt) {
      throw new BadRequestError("Completion has already been requested");
    }

    await this.enterpriseAcceptedProposalRepository.requestCompletion(enterpriseId, input.proposalId);

    try {
      await this.notificationService.send({
        userId: details.customerId,
        type: "COMPLETION_REQUESTED",
        title: "Deal Completion Requested",
        message: `Enterprise marked "${details.productName}" as completed. Please confirm.`,
      });
    } catch (error) {
      console.error("Failed to send completion request notification:", error);
    }
  };
}
