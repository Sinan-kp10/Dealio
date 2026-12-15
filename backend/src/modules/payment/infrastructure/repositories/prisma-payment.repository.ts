import { Prisma } from "../../../../../generated/prisma/client";
import { prisma } from "../../../../infrastructure/database/prisma/prisma-client";
import type {
    CheckoutSummaryEntity,
    CreatePaymentRecordData,
    CustomerPaymentHistoryEntity,
    CustomerPaymentHistoryQueryData,
    FailPaymentEntity,
    MarkPaymentPaidData,
    PaymentBasicEntity,
    PaymentNotificationContextEntity,
    PaymentReceiptEntity,
    VerifyPaymentEntity,
} from "../../domain/entities/payment.entity";
import { IPaymentRepository } from "../../domain/repositories/payment.repository";
import { FailPaymentMapper, failPaymentSelect } from "../mappers/fail-payment.mapper";
import { PaymentHistoryMapper, paymentHistorySelect } from "../mappers/payment-history.mapper";
import { PaymentNotificationMapper, paymentNotificationSelect } from "../mappers/payment-notification.mapper";
import { PaymentReceiptMapper, paymentReceiptSelect } from "../mappers/payment-receipt.mapper";
import { checkoutProposalSelect, paymentBasicSelect, PaymentMapper } from "../mappers/payment.mapper";
import { VerifyPaymentMapper, verifyPaymentSelect } from "../mappers/verify-payment.mapper";

export class PrismaPaymentRepository implements IPaymentRepository {
    findCheckoutDetailsByQuotationId = async (quotationId: string): Promise<CheckoutSummaryEntity | null> => {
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

        return proposal ? PaymentMapper.toCheckoutSummaryEntity(proposal) : null;
    };

    createPayment = async (data: CreatePaymentRecordData): Promise<PaymentBasicEntity> => {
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

        return PaymentMapper.toBasicEntity(payment);
    };

    findByRazorpayReferenceId = async (razorpayReferenceId: string): Promise<PaymentBasicEntity | null> => {
        const payment = await prisma.payments.findUnique({
            where: { razorpay_reference_id: razorpayReferenceId },
            select: paymentBasicSelect,
        });

        return payment ? PaymentMapper.toBasicEntity(payment) : null;
    };

    markPaymentAsPaid = async (data: MarkPaymentPaidData): Promise<VerifyPaymentEntity> => {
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

            const now = new Date();
            await tx.enterprise_payouts.create({
                data: {
                    payment_id: data.paymentId,
                    enterprise_id: data.enterpriseId,
                    amount: data.amount,
                    commission_rate: data.commissionRate,
                    platform_revenue: data.platformRevenue,
                    enterprise_payable: data.enterprisePayable,
                    created_month: new Date(Date.UTC(now.getFullYear(), now.getMonth(), 1)),
                },
            });

            return payment;
        });

        return VerifyPaymentMapper.toEntity(updatedPayment);
    };

    markPaymentAsFailed = async (paymentId: string,razorpayPaymentId?: string): Promise<FailPaymentEntity> => {
        const failedPayment = await prisma.payments.update({
            where: { id: paymentId },
            data: {
                status: "FAILED",
                ...(razorpayPaymentId ? { razorpay_payment_id: razorpayPaymentId } : {}),
            },
            select: failPaymentSelect,
        });

        return FailPaymentMapper.toEntity(failedPayment);
    };

    findCustomerPaymentHistory = async (query: CustomerPaymentHistoryQueryData): Promise<CustomerPaymentHistoryEntity> => {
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
            items: records.map(PaymentHistoryMapper.toEntity),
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

    findReceiptDetailsById = async (paymentId: string): Promise<PaymentReceiptEntity | null> => {
        const payment = await prisma.payments.findUnique({
            where: { id: paymentId },
            select: paymentReceiptSelect,
        });

        return payment ? PaymentReceiptMapper.toEntity(payment) : null;
    };

    findPaymentNotificationContext = async (paymentId: string): Promise<PaymentNotificationContextEntity | null> => {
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

        return PaymentNotificationMapper.toContextEntity(payment, admin?.id);
    };
}
