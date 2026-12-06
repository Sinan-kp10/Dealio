import { IUseCase } from "../../../../shared/application/base.usecase";
import { BadRequestError, NotFoundError } from "../../../../shared/errors/app-error";
import { IStorageService } from "../../../../shared/interfaces/IStorageService";
import { IAdminPaymentRepository } from "../../domain/repositories/admin-payment.repository";
import { RecordPayoutDto } from "../dto/record-payout.dto";

export class RecordPayoutUseCase implements IUseCase<RecordPayoutDto, void> {
    constructor(
        private readonly adminPaymentRepository: IAdminPaymentRepository,
        private readonly storageService: IStorageService
    ) {}

    execute = async (input: RecordPayoutDto): Promise<void> => {
        const payment = await this.adminPaymentRepository.findAdminPaymentDetailsById(input.paymentId);

        if (!payment) {
            throw new NotFoundError("Payment not found");
        }

        if (payment.payout.status === "PAID") {
            throw new BadRequestError("Payout has already been recorded");
        }

        if (payment.proposalStatus !== "COMPLETED") {
            throw new BadRequestError("Payout is only eligible after the customer confirms deal completion");
        }

        let receiptKey: string | null = null;
        if (input.file) {
            receiptKey = `payout-receipts/${input.paymentId}-${Date.now()}`;
            await this.storageService.uploadFile({
                key: receiptKey,
                buffer: input.file.buffer,
                contentType: input.file.mimetype,
            });
        }

        await this.adminPaymentRepository.recordPayout({
            paymentId: input.paymentId,
            transferMethod: input.transferMethod,
            payoutReference: input.payoutReference,
            paidAt: input.paidAt,
            receiptKey,
        });
    };
}
