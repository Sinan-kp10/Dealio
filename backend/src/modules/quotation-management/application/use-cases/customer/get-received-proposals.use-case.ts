import { IUseCase } from "../../../../../shared/application/base.usecase";
import { ICustomerProposalRepository } from "../../../domain/repositories/customer/customer-proposal.repository";
import { GetReceivedProposalsDto, PaginatedCustomerReceivedProposalsDto } from "../../dto/customer/customer-received-proposal.dto";
import { QuotationDtoMapper } from "../../mappers/quotation-dto.mapper";

export class GetReceivedProposalsUseCase implements IUseCase<GetReceivedProposalsDto, PaginatedCustomerReceivedProposalsDto> {
    constructor(
        private readonly customerProposalRepository: ICustomerProposalRepository
    ) {}

    execute = async (input: GetReceivedProposalsDto): Promise<PaginatedCustomerReceivedProposalsDto> => {
        const result = await this.customerProposalRepository.findProposalsByQuotationId(
            input.quotationId,
            input.userId,
            input.query
        );
        return QuotationDtoMapper.toPaginatedReceivedProposalsDto(result);
    };
}
