import { env } from "../../../../config/env.js";
import { IUseCase } from "../../../../shared/application/base.usecase";
import { BadRequestError, ForbiddenError, NotFoundError } from "../../../../shared/errors/app-error";
import { generateTransactionId } from "../../../../shared/utils/reference-code.util";
import { IPaymentRepository } from "../../domain/repositories/payment.repository";
import { CreatePaymentInputDto, CreatePaymentResponseDto } from "../dto/payment.dto";
import { IPaymentGateway } from "../interfaces/payment-gateway.interface";

const MIN_ADVANCE_PERCENTAGE = 10;

export class CreatePaymentUseCase implements IUseCase<CreatePaymentInputDto, CreatePaymentResponseDto>{
    constructor(
        private readonly paymentRepository: IPaymentRepository,
        private readonly paymentGateway: IPaymentGateway
    ) {}

    execute = async (input: CreatePaymentInputDto): Promise<CreatePaymentResponseDto> => {
        const checkout = await this.paymentRepository.findCheckoutDetailsByQuotationId(
            input.quotationId
        );

        if (!checkout) {
            throw new NotFoundError("Accepted proposal not found for this quotation.");
        }

        if (checkout.customerId !== input.userId) {
            throw new ForbiddenError("You are not authorized to pay for this quotation.");
        }

        const minAmount = Math.round((checkout.totalAmount * MIN_ADVANCE_PERCENTAGE) / 100);
        if (input.amount < minAmount) {
            throw new BadRequestError(`Minimum agreed amount is ₹${minAmount}.`);
        }

        if (input.amount > checkout.totalAmount) {
            throw new BadRequestError("Payment amount cannot exceed total amount.");
        }

        const transactionCode = generateTransactionId();
        const amountInPaise = Math.round(input.amount * 100);

        const razorpayReference = await this.paymentGateway.createPayment(amountInPaise,transactionCode);
        
        const payment = await this.paymentRepository.createPayment({
            transactionCode,
            quotationId: checkout.quotationId,
            proposalId: checkout.proposalId,
            customerId: checkout.customerId,
            enterpriseId: checkout.enterpriseId,
            amount: input.amount,
            razorpayReferenceId: razorpayReference.id,
        });

        return {
            paymentId: payment.id,
            transactionCode: payment.transactionCode,
            razorpayReferenceId: razorpayReference.id,
            amountInPaise,
            currency: "INR",
            keyId: env.razorpay.keyId,
        };
    };
}
