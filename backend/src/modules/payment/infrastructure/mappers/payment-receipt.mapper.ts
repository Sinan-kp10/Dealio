import { Prisma } from "../../../../../generated/prisma/client";
import { PaymentReceiptDataDto } from "../../application/dto/payment-receipt.dto";

export const paymentReceiptSelect = {
    id: true,
    customer_id: true,
    transaction_code: true,
    status: true,
    amount: true,
    razorpay_payment_id: true,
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
            item_name: true,
            quantity: true,
            unit_price: true,
            total_amount: true,
        },
    },
    enterprise: {
        select: {
            enterprise_name: true,
            users: {
                select: {
                    email: true,
                },
                take: 1,
                orderBy: { created_at: "asc" },
            },
        },
    },
    customer: {
        select: {
            name: true,
            email: true,
        },
    },
} satisfies Prisma.paymentsSelect;

export type PaymentReceiptRecord = Prisma.paymentsGetPayload<{
    select: typeof paymentReceiptSelect;
}>;

export class PaymentReceiptMapper {
    static toDto(record: PaymentReceiptRecord): PaymentReceiptDataDto {
        return {
            paymentId: record.id,
            customerId: record.customer_id,
            transactionCode: record.transaction_code,
            status: record.status,
            amount: Number(record.amount),
            razorpayPaymentId: record.razorpay_payment_id,
            paidAt: (record.paid_at ?? record.created_at).toISOString(),
            quotationCode: record.quotation.quotation_code,
            proposalCode: record.proposal.proposal_code,
            itemName: record.proposal.item_name,
            quantity: record.proposal.quantity,
            unitPrice: Number(record.proposal.unit_price),
            proposalTotalAmount: Number(record.proposal.total_amount),
            enterpriseName: record.enterprise.enterprise_name,
            enterpriseEmail: record.enterprise.users[0]?.email ?? null,
            customerName: record.customer.name,
            customerEmail: record.customer.email,
        };
    }
}
