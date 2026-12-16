import { IUseCase } from "../../../../shared/application/base.usecase";
import {BadRequestError, ForbiddenError, NotFoundError,} from "../../../../shared/errors/app-error";
import { IPdfService } from "../../../../shared/interfaces/IPdfService";
import { IPaymentRepository } from "../../domain/repositories/payment.repository";
import { renderPaymentReceiptPdf } from "../../infrastructure/pdf/payment-receipt.template";
import {GetPaymentReceiptInputDto,PaymentReceiptFileDto,} from "../dto/payment-receipt.dto";

export class GetPaymentReceiptUseCase implements IUseCase<GetPaymentReceiptInputDto, PaymentReceiptFileDto> {
    constructor(
        private readonly paymentRepository: IPaymentRepository,
        private readonly pdfService: IPdfService
    ){}

    execute = async (input: GetPaymentReceiptInputDto): Promise<PaymentReceiptFileDto> => {
        const receipt = await this.paymentRepository.findReceiptDetailsById(input.paymentId);

        if (!receipt) {
            throw new NotFoundError("Payment record not found.");
        }

        if (receipt.customerId !== input.userId) {
            throw new ForbiddenError("You are not authorized to download this receipt.");
        }

        if (receipt.status !== "PAID") {
            throw new BadRequestError("Receipt is only available for completed payments.");
        }

        const buffer = await this.pdfService.generateBuffer((doc) =>
            renderPaymentReceiptPdf(doc, receipt)
        );

        return {
            filename: `Dealio-Receipt-${receipt.transactionCode}.pdf`,
            buffer,
        };
    };
}
