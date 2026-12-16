import { Prisma } from "../../../../../generated/prisma/client";
import type {
    AdminPaymentListItemEntity,
    AdminPayoutStatus,
} from "../../domain/entities/admin-payment.entity";

export const adminPaymentSelect = {
    id: true,
    payment_id: true,
    amount: true,
    enterprise_payable: true,
    platform_revenue: true,
    commission_rate: true,
    status: true,
    created_at: true,
    payment: {
        select: {
            transaction_code: true,
            customer: {
                select: {
                    name: true,
                    email: true,
                },
            },
            proposal: {
                select: {
                    proposal_code: true,
                    status: true,
                },
            },
            quotation: {
                select: {
                    quotation_code: true,
                },
            },
        },
    },
} satisfies Prisma.enterprise_payoutsSelect;

export type AdminPaymentRecord = Prisma.enterprise_payoutsGetPayload<{select: typeof adminPaymentSelect}>;

export class AdminPaymentMapper {
    static toEntity(record: AdminPaymentRecord): AdminPaymentListItemEntity {
        return {
            payoutId: record.id,
            paymentId: record.payment_id,
            transactionCode: record.payment.transaction_code,
            customerName: record.payment.customer.name,
            customerEmail: record.payment.customer.email,
            proposalCode: record.payment.proposal.proposal_code,
            quotationCode: record.payment.quotation.quotation_code,
            amount: Number(record.amount),
            enterprisePayable: Number(record.enterprise_payable),
            platformRevenue: Number(record.platform_revenue),
            commissionRate: Number(record.commission_rate),
            payoutStatus: record.status as AdminPayoutStatus,
            isPayoutEligible: record.payment.proposal.status === "COMPLETED",
            createdAt: record.created_at.toISOString(),
        };
    }
}
