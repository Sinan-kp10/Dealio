import { Prisma } from "../../../../../generated/prisma/client";
import { AdminPayoutFilterStatus } from "../../application/dto/admin-payment.dto";
import { EnterpriseFinancialOverviewItemDto } from "../../application/dto/enterprise-financial-overview.dto";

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
    static toDto(record: EnterprisePaymentRecord): EnterpriseFinancialOverviewItemDto {
        return {
            payoutId: record.id,
            paymentId: record.payment_id,
            customerName: record.payment.customer.name,
            proposalCode: record.payment.proposal.proposal_code,
            quotationCode: record.payment.quotation.quotation_code,
            dealAmount: Number(record.amount),
            receivable: Number(record.enterprise_payable),
            payoutStatus: record.status as AdminPayoutFilterStatus,
            isPayoutEligible: record.payment.proposal.status === "COMPLETED",
            payoutDate: record.paid_at ? record.paid_at.toISOString() : null,
        };
    }
}
