import { Prisma } from "../../../../../generated/prisma/client";
import type { CheckoutSummaryEntity, PaymentBasicEntity } from "../../domain/entities/payment.entity";

export const paymentBasicSelect = {
    id: true,
    transaction_code: true,
    amount: true,
    status: true,
    quotation_id: true,
    proposal_id: true,
    customer_id: true,
    enterprise_id: true,
} satisfies Prisma.paymentsSelect;

export type PaymentBasicRecord = Prisma.paymentsGetPayload<{select: typeof paymentBasicSelect}>;

export const checkoutProposalSelect = {
    id: true,
    enterprise_id: true,
    item_name: true,
    quantity: true,
    unit_price: true,
    total_amount: true,
    enterprise: {
        select: {
            enterprise_name: true,
        },
    },
    quotation: {
        select: {
            id: true,
            customer_id: true,
        },
    },
} satisfies Prisma.proposalsSelect;

export type CheckoutProposalRecord = Prisma.proposalsGetPayload<{select: typeof checkoutProposalSelect}>;

export class PaymentMapper {
    static toBasicEntity(payment: PaymentBasicRecord): PaymentBasicEntity {
        return {
            id: payment.id,
            transactionCode: payment.transaction_code,
            amount: Number(payment.amount),
            status: payment.status,
            quotationId: payment.quotation_id,
            proposalId: payment.proposal_id,
            customerId: payment.customer_id,
            enterpriseId: payment.enterprise_id,
        };
    }

    static toCheckoutSummaryEntity(proposal: CheckoutProposalRecord): CheckoutSummaryEntity {
        return {
            quotationId: proposal.quotation.id,
            customerId: proposal.quotation.customer_id,
            proposalId: proposal.id,
            enterpriseId: proposal.enterprise_id,
            enterpriseName: proposal.enterprise.enterprise_name,
            itemName: proposal.item_name,
            quantity: proposal.quantity,
            unitPrice: Number(proposal.unit_price),
            totalAmount: Number(proposal.total_amount),
        };
    }
}
