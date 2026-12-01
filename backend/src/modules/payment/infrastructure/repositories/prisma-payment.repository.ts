import { prisma } from "../../../../infrastructure/database/prisma/prisma-client";
import { CheckoutSummaryDto, PaymentBasicDto } from "../../application/dto/checkout.dto";
import {CreatePaymentRecordDto, FailPaymentResponseDto, MarkPaymentPaidDto, VerifyPaymentResponseDto} from "../../application/dto/payment.dto";
import { IPaymentRepository } from "../../domain/repositories/payment.repository";
import { FailPaymentMapper, failPaymentSelect } from "../mappers/fail-payment.mapper";
import {checkoutProposalSelect,paymentBasicSelect,PaymentMapper} from "../mappers/payment.mapper";
import {VerifyPaymentMapper,verifyPaymentSelect} from "../mappers/verify-payment.mapper";

export class PrismaPaymentRepository implements IPaymentRepository {
    findById = async (id: string): Promise<PaymentBasicDto | null> => {
        const payment = await prisma.payments.findUnique({
            where: { id },
            select: paymentBasicSelect,
        });

        return payment ? PaymentMapper.toBasicDto(payment) : null;
    };

    findCheckoutDetailsByQuotationId = async (quotationId: string): Promise<CheckoutSummaryDto | null> => {
        const proposal = await prisma.proposals.findFirst({
            where: {
                quotation_id: quotationId,
                status: "ACCEPTED",
                quotation: {
                    status: "ACCEPTED",
                },
            },
            select: checkoutProposalSelect,
        });

        return proposal ? PaymentMapper.toCheckoutSummaryDto(proposal) : null;
    };

    createPayment = async (data: CreatePaymentRecordDto): Promise<PaymentBasicDto> => {
        const payment = await prisma.payments.create({
            data: {
                transaction_code: data.transactionCode,
                quotation_id: data.quotationId,
                proposal_id: data.proposalId,
                customer_id: data.customerId,
                enterprise_id: data.enterpriseId,
                amount: data.amount,
                razorpay_reference_id: data.razorpayReferenceId,
            },
            select: paymentBasicSelect,
        });

        return PaymentMapper.toBasicDto(payment);
    };

    findByRazorpayReferenceId = async (razorpayReferenceId: string): Promise<PaymentBasicDto | null> => {
        const payment = await prisma.payments.findUnique({
            where: { razorpay_reference_id: razorpayReferenceId },
            select: paymentBasicSelect,
        });

        return payment ? PaymentMapper.toBasicDto(payment) : null;
    };

    markPaymentAsPaid = async (data: MarkPaymentPaidDto): Promise<VerifyPaymentResponseDto> => {
        const paidAt = new Date();

        const updatedPayment = await prisma.$transaction(async (tx) => {
            const payment = await tx.payments.update({
                where: { id: data.paymentId },
                data: {
                    status: "PAID",
                    razorpay_payment_id: data.razorpayPaymentId,
                    razorpay_signature: data.razorpaySignature,
                    paid_at: paidAt,
                },
                select: verifyPaymentSelect,
            });

            await tx.quotation_requests.update({
                where: { id: data.quotationId },
                data: {
                    status: "PAID",
                    paid_at: paidAt,
                },
            });

            await tx.proposals.update({
                where: { id: data.proposalId },
                data: {
                    status: "PAID",
                },
            });

            return payment;
        });

        return VerifyPaymentMapper.toDto(updatedPayment);
    };

    markPaymentAsFailed = async (paymentId: string,razorpayPaymentId?: string): Promise<FailPaymentResponseDto> => {
        const failedPayment = await prisma.payments.update({
            where: { id: paymentId },
            data: {
                status: "FAILED",
                ...(razorpayPaymentId ? { razorpay_payment_id: razorpayPaymentId } : {}),
            },
            select: failPaymentSelect,
        });

        return FailPaymentMapper.toDto(failedPayment);
    };
}
