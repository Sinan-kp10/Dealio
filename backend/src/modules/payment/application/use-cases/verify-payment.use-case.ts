import { IUseCase } from "../../../../shared/application/base.usecase";
import {BadRequestError,ConflictError,ForbiddenError,NotFoundError,} from "../../../../shared/errors/app-error";
import { IPaymentRepository } from "../../domain/repositories/payment.repository";
import {VerifyPaymentInputDto,VerifyPaymentResponseDto,} from "../dto/payment.dto";
import { IPaymentGateway } from "../interfaces/payment-gateway.interface";

export class VerifyPaymentUseCase implements IUseCase<VerifyPaymentInputDto, VerifyPaymentResponseDto>{
    constructor(
        private readonly paymentRepository: IPaymentRepository,
        private readonly paymentGateway: IPaymentGateway
    ) {}

    execute = async (input: VerifyPaymentInputDto): Promise<VerifyPaymentResponseDto> => {
        const payment = await this.paymentRepository.findByRazorpayReferenceId(input.razorpayReferenceId);

        if (!payment) {
            throw new NotFoundError("Payment record not found.");
        }

        if (payment.customerId !== input.userId) {
            throw new ForbiddenError("You are not authorized to verify this payment.");
        }

        if (payment.status === "PAID") {
            throw new ConflictError("This payment has already been verified.");
        }

        if (payment.status !== "PENDING") {
            throw new BadRequestError("This payment cannot be verified.");
        }

        const isSignatureValid = this.paymentGateway.verifySignature(
            input.razorpayReferenceId,
            input.razorpayPaymentId,
            input.razorpaySignature
        );

        if (!isSignatureValid) {
            throw new BadRequestError("Invalid payment signature.");
        }

        const result =  this.paymentRepository.markPaymentAsPaid({
            paymentId: payment.id,
            quotationId: payment.quotationId,
            proposalId: payment.proposalId,
            razorpayPaymentId: input.razorpayPaymentId,
            razorpaySignature: input.razorpaySignature,
        });

        return result
    };
}
