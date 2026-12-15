import { Prisma } from "../../../../../../generated/prisma/client";
import type { EnterpriseAcceptedProposalDetailsEntity } from "../../../domain/entities/enterprise/enterprise-accepted-proposal.entity";
import { EnterpriseAcceptedProposalStatus } from "../../../application/dto/enterprise/enterprise-accepted-proposal-list.dto";

export const enterpriseAcceptedProposalDetailsSelect = {
  id: true,
  quotation_id: true,
  quantity: true,
  unit_price: true,
  total_amount: true,
  status: true,
  completion_requested_at: true,
  completion_rejected_reason: true,
  updated_at: true,
  payments: {
    where: { status: "PAID" },
    select: {
      amount: true,
      payout: {
        select: {
          status: true,
          enterprise_payable: true,
        },
      },
    },
  },
  quotation: {
    select: {
      customer_id: true,
      product_name: true,
      accepted_at: true,
      paid_at: true,
      completed_at: true,
      customer: {
        select: {
          name: true,
        },
      },
    },
  },
} satisfies Prisma.proposalsSelect;

export type EnterpriseAcceptedProposalDetailsRecord = Prisma.proposalsGetPayload<{select: typeof enterpriseAcceptedProposalDetailsSelect;}>;

export class EnterpriseAcceptedProposalDetailsMapper {
  static toDetailsEntity(data: EnterpriseAcceptedProposalDetailsRecord): EnterpriseAcceptedProposalDetailsEntity {
    const totalAmount = Number(data.total_amount);
    const payment = data.payments[0];
    const customerPaidAmount = payment ? Number(payment.amount) : 0;
    const enterprisePayoutAmount =  payment?.payout?.status === "PAID" ? Number(payment.payout.enterprise_payable) : 0;

    return {
      id: data.id,
      quotationId: data.quotation_id,
      customerId: data.quotation.customer_id,
      productName: data.quotation.product_name,
      status: data.status as EnterpriseAcceptedProposalStatus,
      quantity: data.quantity,
      unitPrice: Number(data.unit_price),
      totalAmount,
      customerPaidAmount,
      enterprisePayoutAmount,
      customer: {
        name: data.quotation.customer.name,
      },
      acceptedAt: data.quotation.accepted_at ?? data.updated_at,
      paidAt: data.quotation.paid_at,
      completedAt: data.quotation.completed_at,
      completionRequestedAt: data.completion_requested_at,
      completionRejectedReason: data.completion_rejected_reason,
    };
  }
}
