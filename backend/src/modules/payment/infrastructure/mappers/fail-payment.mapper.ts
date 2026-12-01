import { Prisma } from "../../../../../generated/prisma/client";
import { FailPaymentResponseDto } from "../../application/dto/payment.dto";

export const failPaymentSelect = {
    id: true,
    transaction_code: true,
    quotation_id: true,
    status: true,
    amount: true,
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

export type FailPaymentRecord = Prisma.paymentsGetPayload<{
    select: typeof failPaymentSelect;
}>;

export class FailPaymentMapper {
    static toDto(payment: FailPaymentRecord): FailPaymentResponseDto {
        return {
            paymentId: payment.id,
            transactionCode: payment.transaction_code,
            quotationId: payment.quotation_id,
            quotationCode: payment.quotation.quotation_code,
            proposalCode: payment.proposal.proposal_code,
            status: payment.status,
            amount: Number(payment.amount),
        };
    }
}
