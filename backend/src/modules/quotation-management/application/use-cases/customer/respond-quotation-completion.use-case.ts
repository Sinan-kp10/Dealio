import { IUseCase } from "../../../../../shared/application/base.usecase";
import { BadRequestError, NotFoundError } from "../../../../../shared/errors/app-error";
import { INotificationService } from "../../../../../shared/interfaces/INotificationService";
import { IQuotationRequestRepository } from "../../../domain/repositories/customer/quotation.request.repository";
import { RespondQuotationCompletionDto } from "../../dto/customer/quoatation-deatails.dto";

export class RespondQuotationCompletionUseCase implements IUseCase<RespondQuotationCompletionDto, void> {
    constructor(
        private readonly quotationRequestRepository: IQuotationRequestRepository,
        private readonly notificationService: INotificationService
    ) {}

    execute = async (input: RespondQuotationCompletionDto): Promise<void> => {
        const details = await this.quotationRequestRepository.findQuotationRequestDetails(input.quotationId);

        if (!details) {
            throw new NotFoundError("Quotation request not found");
        }

        if (!details.acceptedProposalId) {
            throw new BadRequestError("No accepted proposal found for this quotation");
        }

        if (!details.completionRequestedAt) {
            throw new BadRequestError("No pending completion request found");
        }

        if (input.action === "ACCEPT") {
            await this.quotationRequestRepository.acceptCompletion(
                input.quotationId,
                details.acceptedProposalId
            );
        } else {
            await this.quotationRequestRepository.rejectCompletion(
                details.acceptedProposalId,
                input.reason
            );
        }

        if (details.acceptedEnterpriseUserId) {
            try {
                await this.notificationService.send({
                    userId: details.acceptedEnterpriseUserId,
                    type: input.action === "ACCEPT" ? "DEAL_COMPLETED" : "COMPLETION_REJECTED",
                    title: input.action === "ACCEPT" ? "Deal Completed" : "Completion Request Rejected",
                    message:
                        input.action === "ACCEPT"
                            ? `Customer confirmed completion for "${details.productName}".`
                            : `Customer rejected completion for "${details.productName}". Please review and resubmit.`,
                });
            } catch (error) {
                console.error("Failed to send completion response notification:", error);
            }
        }
    };
}
