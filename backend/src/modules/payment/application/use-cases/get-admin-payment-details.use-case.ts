import { IUseCase } from "../../../../shared/application/base.usecase";
import { NotFoundError } from "../../../../shared/errors/app-error";
import { IStorageService } from "../../../../shared/interfaces/IStorageService";
import { IAdminPaymentRepository } from "../../domain/repositories/admin-payment.repository";
import { AdminPaymentDetailsResponseDto } from "../dto/admin-payment-details.dto";
import { PaymentDtoMapper } from "../mappers/payment-dto.mapper";

export class GetAdminPaymentDetailsUseCase implements IUseCase<string, AdminPaymentDetailsResponseDto> {
    constructor(
        private readonly adminPaymentRepository: IAdminPaymentRepository,
        private readonly storageService: IStorageService
    ) {}

    execute = async (paymentId: string): Promise<AdminPaymentDetailsResponseDto> => {
        const payment = await this.adminPaymentRepository.findAdminPaymentDetailsById(paymentId);

        if (!payment) {
            throw new NotFoundError("Payment not found");
        }

        if (payment.payout.receiptUrl) {
            payment.payout.receiptUrl = await this.storageService.getFileUrl(payment.payout.receiptUrl);
        }

        return PaymentDtoMapper.toAdminPaymentDetailsDto(payment);
    };
}
