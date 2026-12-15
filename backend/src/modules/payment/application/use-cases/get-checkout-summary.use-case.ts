import { IUseCase } from "../../../../shared/application/base.usecase";
import { ForbiddenError, NotFoundError } from "../../../../shared/errors/app-error";
import { IPaymentRepository } from "../../domain/repositories/payment.repository";
import { CheckoutSummaryDto, GetCheckoutInputDto } from "../dto/checkout.dto";
import { PaymentDtoMapper } from "../mappers/payment-dto.mapper";

export class GetCheckoutSummaryUseCase implements IUseCase<GetCheckoutInputDto, CheckoutSummaryDto> {
    constructor(private readonly paymentRepository: IPaymentRepository) {}

    execute = async (input: GetCheckoutInputDto): Promise<CheckoutSummaryDto> => {
        
        const checkout = await this.paymentRepository.findCheckoutDetailsByQuotationId(input.quotationId);

        if (!checkout) {
            throw new NotFoundError("Accepted proposal not found for this quotation.");
        }

        if (checkout.customerId !== input.userId) {
            throw new ForbiddenError("You are not authorized to access this checkout.");
        }

        return PaymentDtoMapper.toCheckoutSummaryDto(checkout);
    };
}
