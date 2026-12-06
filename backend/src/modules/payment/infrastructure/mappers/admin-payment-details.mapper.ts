import { Prisma } from "../../../../../generated/prisma/client";
import { AdminPaymentDetailsResponseDto } from "../../application/dto/admin-payment-details.dto";

export const adminPaymentDetailsSelect = {
    id: true,
    transaction_code: true,
    paid_at: true,
    created_at: true,
    customer_id: true,
    amount: true,
    proposal: {
        select: {
            proposal_code: true,
            status: true,
            quotation: {
                select: {
                    quotation_code: true,
                },
            },
            enterprise: {
                select: {
                    id: true,
                    users: {
                        where: { role: "ENTERPRISE_MANAGER" },
                        select: { id: true },
                    },
                    bank_accounts: {
                        select: {
                            account_holder_name: true,
                            account_type: true,
                            account_number: true,
                            ifsc_code: true,
                            upi_id: true,
                        },
                    },
                },
            },
        },
    },
    payout: {
        select: {
            id: true,
            status: true,
            commission_rate: true,
            platform_revenue: true,
            enterprise_payable: true,
            transfer_method: true,
            payout_reference: true,
            paid_at: true,
            receipt_key: true,
        },
    },
} satisfies Prisma.paymentsSelect;

export type AdminPaymentDetailsRecord = Prisma.paymentsGetPayload<{select: typeof adminPaymentDetailsSelect}>

export class AdminPaymentDetailsMapper {
    static toDto(record: AdminPaymentDetailsRecord): AdminPaymentDetailsResponseDto {
        const enterprise = record.proposal.enterprise;
        const bank = enterprise.bank_accounts[0];
        const payout = record.payout!;
        const amountReceived = Number(record.amount);

        return {
            paymentId: record.id,
            transactionCode: record.transaction_code,
            paidAt: (record.paid_at ?? record.created_at).toISOString(),
            quotationCode: record.proposal.quotation.quotation_code,
            proposalCode: record.proposal.proposal_code,
            proposalStatus: record.proposal.status,
            customerId: record.customer_id,
            enterpriseId: enterprise.id,
            enterpriseUserId: enterprise.users[0]?.id ?? null,
            financials: {
                amountReceived,
                commissionRate: Number(payout.commission_rate),
                platformRevenue: Number(payout.platform_revenue),
                enterprisePayable: Number(payout.enterprise_payable),
            },
            enterpriseBank: {
                accountHolderName: bank.account_holder_name,
                accountType: bank.account_type,
                accountNumber: bank.account_number,
                ifscCode: bank.ifsc_code,
                upiId: bank.upi_id,
            },
            payout: {
                payoutId: payout.id,
                status: payout.status,
                transferMethod: payout.transfer_method,
                payoutReference: payout.payout_reference,
                paidAt: payout.paid_at ? payout.paid_at.toISOString() : null,
                receiptUrl: payout.receipt_key,
            },
        };
    }
}
