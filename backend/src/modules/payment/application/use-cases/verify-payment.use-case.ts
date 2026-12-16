import { IUseCase } from "../../../../shared/application/base.usecase";
import {BadRequestError,ConflictError,ForbiddenError,NotFoundError,} from "../../../../shared/errors/app-error";
import { INotificationService } from "../../../../shared/interfaces/INotificationService";
import { IPlatformSettingsRepository } from "../../../platform-settings/domain/repositories/platform-settings.repository";
import { IPaymentRepository } from "../../domain/repositories/payment.repository";
import {VerifyPaymentInputDto,VerifyPaymentResponseDto,} from "../dto/payment.dto";
import { IPaymentGateway } from "../interfaces/payment-gateway.interface";

export class VerifyPaymentUseCase implements IUseCase<VerifyPaymentInputDto, VerifyPaymentResponseDto> {
    constructor(
        private readonly paymentRepository: IPaymentRepository,
        private readonly paymentGateway: IPaymentGateway,
        private readonly notificationService: INotificationService,
        private readonly platformSettingsRepository: IPlatformSettingsRepository
    ) {}

    execute = async (input: VerifyPaymentInputDto): Promise<VerifyPaymentResponseDto> => {
        const payment = await this.paymentRepository.findByRazorpayReferenceId(
            input.razorpayReferenceId
        );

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

        const { commissionRate } = await this.platformSettingsRepository.getPlatformSettings();
        const platformRevenue = Number(((payment.amount * commissionRate) / 100).toFixed(2));
        const enterprisePayable = Number((payment.amount - platformRevenue).toFixed(2));

        const result = await this.paymentRepository.markPaymentAsPaid({
            paymentId: payment.id,
            quotationId: payment.quotationId,
            proposalId: payment.proposalId,
            enterpriseId: payment.enterpriseId,
            amount: payment.amount,
            commissionRate,
            platformRevenue,
            enterprisePayable,
            razorpayPaymentId: input.razorpayPaymentId,
            razorpaySignature: input.razorpaySignature,
        });

        await this.notifyPaymentParties(payment.id, result);

        return result;
    };

    private notifyPaymentParties = async (paymentId: string, result: VerifyPaymentResponseDto): Promise<void> => {
        try {
            const context = await this.paymentRepository.findPaymentNotificationContext(paymentId);
            if (!context) return;

            const formattedAmount = `₹${Math.round(result.amount).toLocaleString("en-IN")}`;

            const notifications: Promise<void>[] = [];
            if (context.enterpriseUserId) {
                notifications.push(
                    this.notificationService.send({
                        userId: context.enterpriseUserId,
                        type: "PAYMENT_RECEIVED",
                        title: "Payment Received",
                        message: `${context.customerName} paid ${formattedAmount} for proposal ${result.proposalCode}.`,
                    })
                );
            }
            if (context.adminUserId) {
                notifications.push(
                    this.notificationService.send({
                        userId: context.adminUserId,
                        type: "PAYMENT_RECEIVED",
                        title: "Customer Payment Received",
                        message: `${context.customerName} paid ${formattedAmount} to "${context.enterpriseName}" for proposal ${result.proposalCode}.`,
                    })
                );
            }
            await Promise.all(notifications);
        } catch (error) {
            console.error("Failed to notify payment parties:", error);
        }
    };
}
