import { IUseCase } from "../../../../../shared/application/base.usecase";
import { BadRequestError, ConflictError, NotFoundError } from "../../../../../shared/errors/app-error";
import { INotificationService } from "../../../../../shared/interfaces/INotificationService";
import { generateProposalCode } from "../../../../../shared/utils/reference-code.util";
import { IEnterpriseProposalRepository } from "../../../domain/repositories/enterprise/enterprise-proposal.repository";
import { CreateProposalInputDto } from "../../dto/enterprise/enterprise-proposal.dto";

export class CreateProposalUseCase implements IUseCase<CreateProposalInputDto, void> {
    constructor(
        private readonly enterpriseProposalRepository: IEnterpriseProposalRepository,
        private readonly notificationService: INotificationService
    ) {}

    execute = async (input: CreateProposalInputDto): Promise<void> => {
        const enterpriseId = await this.enterpriseProposalRepository.findEnterpriseIdByUserId(input.userId);
        if (!enterpriseId) {
            throw new NotFoundError("Enterprise not found");
        }

        const quotation = await this.enterpriseProposalRepository.findQuotationById(input.quotationId);
        if (!quotation) {
            throw new NotFoundError("Quotation not found");
        }

        if (quotation.status === "CANCELLED") {
            throw new BadRequestError("This quotation request has been cancelled by the customer");
        }

        if (quotation.status === "ACCEPTED" || quotation.status === "PAID" || quotation.status === "COMPLETED") {
            throw new BadRequestError("This quotation request has already been closed by the customer");
        }

        const existingProposal = await this.enterpriseProposalRepository.findProposalByQuotationAndEnterprise(
            input.quotationId,
            enterpriseId
        );
        if (existingProposal) {
            throw new ConflictError("A proposal has already been submitted for this quotation");
        }

        const totalAmount = Number((input.quantity * input.unitPrice).toFixed(2));
        const proposalCode = generateProposalCode();
        await this.enterpriseProposalRepository.createEnterpriseProposal(
            enterpriseId,
            input,
            totalAmount,
            proposalCode
        );

        await this.notificationService.send({
            userId: quotation.customerId,
            type: "NEW_PROPOSAL_RECEIVED",
            title: "New Proposal Received",
            message: `An enterprise has submitted a proposal for your quotation "${quotation.productName}".`,
        });
    };
}
