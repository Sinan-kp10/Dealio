import { IUseCase } from "../../../../shared/application/base.usecase";
import { IPaymentRepository } from "../../domain/repositories/payment.repository";
import { CustomerPaymentHistoryQueryDto, CustomerPaymentHistoryResponseDto } from "../dto/payment-history.dto";
import { PaymentDtoMapper } from "../mappers/payment-dto.mapper";

export class GetCustomerPaymentHistoryUseCase implements IUseCase<CustomerPaymentHistoryQueryDto, CustomerPaymentHistoryResponseDto> {
    constructor(private readonly paymentRepository: IPaymentRepository){}

    execute = async (input: CustomerPaymentHistoryQueryDto): Promise<CustomerPaymentHistoryResponseDto> => {
        const result = await this.paymentRepository.findCustomerPaymentHistory(input);
        return PaymentDtoMapper.toCustomerPaymentHistoryDto(result);
    };
}
