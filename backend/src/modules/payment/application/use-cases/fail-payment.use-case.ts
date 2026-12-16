import { IUseCase } from "../../../../shared/application/base.usecase";
import {ConflictError,ForbiddenError,NotFoundError} from "../../../../shared/errors/app-error";
import { IPaymentRepository } from "../../domain/repositories/payment.repository";
import {FailPaymentInputDto,FailPaymentResponseDto,
} from "../dto/payment.dto";

export class FailPaymentUseCase implements IUseCase<FailPaymentInputDto, FailPaymentResponseDto>{
    constructor(private readonly paymentRepository: IPaymentRepository) {}

    execute = async (input: FailPaymentInputDto): Promise<FailPaymentResponseDto> => {
        const payment = await this.paymentRepository.findByRazorpayReferenceId(input.razorpayReferenceId);

        if (!payment) {
            throw new NotFoundError("Payment record not found.");
        }

        if (payment.customerId !== input.userId) {
            throw new ForbiddenError("You are not authorized to update this payment.");
        }

        if (payment.status === "PAID") {
            throw new ConflictError("Paid payment cannot be marked as failed.");
        }

        return this.paymentRepository.markPaymentAsFailed(payment.id,input.razorpayPaymentId);
    };
}
