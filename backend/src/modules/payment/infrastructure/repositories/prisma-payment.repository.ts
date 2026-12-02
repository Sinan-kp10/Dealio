import { Prisma } from "../../../../../generated/prisma/client";
import { prisma } from "../../../../infrastructure/database/prisma/prisma-client";
import { CheckoutSummaryDto, PaymentBasicDto } from "../../application/dto/checkout.dto";
import { CustomerPaymentHistoryQueryDto,CustomerPaymentHistoryResponseDto,} from "../../application/dto/payment-history.dto";
import { PaymentReceiptDataDto } from "../../application/dto/payment-receipt.dto";
import {
    CreatePaymentRecordDto,
    FailPaymentResponseDto,
    MarkPaymentPaidDto,
    PaymentNotificationContextDto,
    VerifyPaymentResponseDto,
} from "../../application/dto/payment.dto";
import { IPaymentRepository } from "../../domain/repositories/payment.repository";
import { FailPaymentMapper, failPaymentSelect } from "../mappers/fail-payment.mapper";
import { PaymentHistoryMapper, paymentHistorySelect } from "../mappers/payment-history.mapper";
import { PaymentNotificationMapper, paymentNotificationSelect } from "../mappers/payment-notification.mapper";
import { PaymentReceiptMapper, paymentReceiptSelect } from "../mappers/payment-receipt.mapper";
import { checkoutProposalSelect, paymentBasicSelect, PaymentMapper } from "../mappers/payment.mapper";
import { VerifyPaymentMapper, verifyPaymentSelect } from "../mappers/verify-payment.mapper";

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

            await tx.enterprise_payouts.create({
                data: {
                    payment_id: data.paymentId,
                    enterprise_id: data.enterpriseId,
                    amount: data.amount,
                    commission_rate: data.commissionRate,
                    platform_revenue: data.platformRevenue,
                    enterprise_payable: data.enterprisePayable,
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

    findCustomerPaymentHistory = async (query: CustomerPaymentHistoryQueryDto): Promise<CustomerPaymentHistoryResponseDto> => {
        const { customerId, page, limit, search, status } = query;
        const searchTerm = search?.trim();

        const where: Prisma.paymentsWhereInput = {
            customer_id: customerId,
            status: status ?? { in: ["PAID", "FAILED"] },
            ...(searchTerm
                ? {
                      OR: [
                          { transaction_code: { contains: searchTerm, mode: "insensitive" } },
                          {
                              quotation: {
                                  quotation_code: { contains: searchTerm, mode: "insensitive" },
                              },
                          },
                          {
                              proposal: {
                                  proposal_code: { contains: searchTerm, mode: "insensitive" },
                              },
                          },
                          {
                              enterprise: {
                                  enterprise_name: { contains: searchTerm, mode: "insensitive" },
                              },
                          },
                      ],
                  }
                : {}),
        };

        const skip = (page - 1) * limit;

        const [records, filteredTotal, completedCount, failedCount, spentAggregate] =
            await Promise.all([
                prisma.payments.findMany({
                    where,
                    select: paymentHistorySelect,
                    orderBy: { created_at: "desc" },
                    skip,
                    take: limit,
                }),
                prisma.payments.count({ where }),
                prisma.payments.count({
                    where: { customer_id: customerId, status: "PAID" },
                }),
                prisma.payments.count({
                    where: { customer_id: customerId, status: "FAILED" },
                }),
                prisma.payments.aggregate({
                    where: { customer_id: customerId, status: "PAID" },
                    _sum: { amount: true },
                }),
            ]);

        return {
            items: records.map(PaymentHistoryMapper.toItemDto),
            summary: {
                totalPayments: completedCount + failedCount,
                completedPayments: completedCount,
                failedPayments: failedCount,
                totalSpent: Number(spentAggregate._sum.amount ?? 0),
            },
            pagination: {
                total: filteredTotal,
                page,
                limit,
                totalPages: Math.max(1, Math.ceil(filteredTotal / limit)),
            },
        };
    };

    findReceiptDetailsById = async (paymentId: string): Promise<PaymentReceiptDataDto | null> => {
        const payment = await prisma.payments.findUnique({
            where: { id: paymentId },
            select: paymentReceiptSelect,
        });

        return payment ? PaymentReceiptMapper.toDto(payment) : null;
    };

    findPaymentNotificationContext = async (paymentId: string): Promise<PaymentNotificationContextDto | null> => {
        const [payment, admin] = await Promise.all([
            prisma.payments.findUnique({
                where: { id: paymentId },
                select: paymentNotificationSelect,
            }),
            prisma.users.findFirst({
                where: { role: "ADMIN", status: "ACTIVE" },
                select: { id: true },
            }),
        ]);

        return PaymentNotificationMapper.toContextDto(payment, admin?.id);
    };
}
