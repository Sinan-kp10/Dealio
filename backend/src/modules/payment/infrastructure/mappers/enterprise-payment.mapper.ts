import { Prisma } from "../../../../../generated/prisma/client";
import type {
    EnterpriseFinancialOverviewItemEntity,
    EnterprisePayoutStatus,
} from "../../domain/entities/enterprise-payment.entity";

export const enterprisePaymentSelect = {
    id: true,
    payment_id: true,
    amount: true,
    enterprise_payable: true,
    status: true,
    paid_at: true,
    payment: {
        select: {
            customer: {
                select: {
                    name: true,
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

export type EnterprisePaymentRecord = Prisma.enterprise_payoutsGetPayload<{select: typeof enterprisePaymentSelect}>;

export class EnterprisePaymentMapper {
    static toEntity(record: EnterprisePaymentRecord): EnterpriseFinancialOverviewItemEntity {
        return {
            payoutId: record.id,
            paymentId: record.payment_id,
            customerName: record.payment.customer.name,
            proposalCode: record.payment.proposal.proposal_code,
            quotationCode: record.payment.quotation.quotation_code,
            dealAmount: Number(record.amount),
            receivable: Number(record.enterprise_payable),
            payoutStatus: record.status as EnterprisePayoutStatus,
            isPayoutEligible: record.payment.proposal.status === "COMPLETED",
            payoutDate: record.paid_at ? record.paid_at.toISOString() : null,
        };
    }
}
