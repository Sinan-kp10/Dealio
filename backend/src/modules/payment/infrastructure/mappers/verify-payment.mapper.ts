import { Prisma } from "../../../../../generated/prisma/client";
import type { VerifyPaymentEntity } from "../../domain/entities/payment.entity";

export const verifyPaymentSelect = {
    id: true,
    transaction_code: true,
    status: true,
    amount: true,
    paid_at: true,
    quotation: {
        select: {
            quotation_code: true,
        },
    },
    proposal: {
        select: {
            proposal_code: true,
        },
    },
} satisfies Prisma.paymentsSelect;

export type VerifyPaymentRecord = Prisma.paymentsGetPayload<{select: typeof verifyPaymentSelect}>;

export class VerifyPaymentMapper {
    static toEntity(payment: VerifyPaymentRecord): VerifyPaymentEntity {
        return {
            paymentId: payment.id,
            transactionCode: payment.transaction_code,
            quotationCode: payment.quotation.quotation_code,
            proposalCode: payment.proposal.proposal_code,
            status: payment.status,
            amount: Number(payment.amount),
            paidAt: payment.paid_at ? payment.paid_at.toISOString() : new Date().toISOString(),
        };
    }
}
