import { IUseCase } from "../../../../../shared/application/base.usecase";
import { IQuotationRequestRepository } from "../../../domain/repositories/customer/quotation.request.repository";
import { QuotationRequestListItemDto } from "../../dto/customer/quotation-request-list.dto";
import { QuotationDtoMapper } from "../../mappers/quotation-dto.mapper";

export class GetRecentQuotationRequestsUseCase implements IUseCase<string, QuotationRequestListItemDto[]> {
    constructor(
        private readonly quotationRequestRepository: IQuotationRequestRepository
    ) {}

    execute = async (userId: string): Promise<QuotationRequestListItemDto[]> => {
        const items = await this.quotationRequestRepository.recentQuotationRequests(userId);
        return items.map(QuotationDtoMapper.toQuotationRequestListItemDto);
    };
}
