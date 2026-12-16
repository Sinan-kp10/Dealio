import { Prisma } from "../../../../../generated/prisma/client";
import type { CustomerPaymentHistoryEntity, PaymentHistoryStatus } from "../../domain/entities/payment.entity";

export const paymentHistorySelect = {
    id: true,
    transaction_code: true,
    quotation_id: true,
    proposal_id: true,
    amount: true,
    status: true,
    paid_at: true,
    created_at: true,
    quotation: {
        select: {
            quotation_code: true,
        },
    },
    proposal: {
        select: {
            proposal_code: true,
            total_amount: true,
        },
    },
    enterprise: {
        select: {
            enterprise_name: true,
        },
    },
} satisfies Prisma.paymentsSelect;

export type PaymentHistoryRecord = Prisma.paymentsGetPayload<{select: typeof paymentHistorySelect}>;

export class PaymentHistoryMapper {
    static toEntity(record: PaymentHistoryRecord): CustomerPaymentHistoryEntity["items"][number] {
        return {
            paymentId: record.id,
            transactionCode: record.transaction_code,
            quotationId: record.quotation_id,
            quotationCode: record.quotation.quotation_code,
            proposalId: record.proposal_id,
            proposalCode: record.proposal.proposal_code,
            enterpriseName: record.enterprise.enterprise_name,
            amount: Number(record.amount),
            proposalTotalAmount: Number(record.proposal.total_amount),
            status: record.status as PaymentHistoryStatus,
            paidAt: record.paid_at ? record.paid_at.toISOString() : null,
            createdAt: record.created_at.toISOString(),
        };
    }
}
