import { IUseCase } from "../../../../shared/application/base.usecase";
import { IPaymentRepository } from "../../domain/repositories/payment.repository";
import { CustomerPaymentHistoryQueryDto, CustomerPaymentHistoryResponseDto } from "../dto/payment-history.dto";

export class GetCustomerPaymentHistoryUseCase implements IUseCase<CustomerPaymentHistoryQueryDto, CustomerPaymentHistoryResponseDto> {
    constructor(private readonly paymentRepository: IPaymentRepository){}

    execute = async (input: CustomerPaymentHistoryQueryDto): Promise<CustomerPaymentHistoryResponseDto> => {
        return this.paymentRepository.findCustomerPaymentHistory(input);
    };
}
