import { Prisma } from "../../../../../../generated/prisma/client";
import type { QuotationRequestDetailsEntity } from "../../../domain/entities/customer/customer-quotation-request.entity";
import { QuotationRequestStatus } from "../../../domain/entities/customer/customer-quotation-request.entity";

export const quotationRequestDetailsSelect = {
    id: true,
    product_name: true,
    quantity: true,
    budget: true,
    location: true,
    description: true,
    status: true,
    created_at: true,
    cancelled_at: true,
    accepted_at: true,
    paid_at: true,
    completed_at: true,
    category: {
        select: {
            id: true,
            name: true,
        },
    },
    subcategory: {
        select: {
            id: true,
            name: true,
        },
    },
    proposals: {
        where: {
            status: { in: ["ACCEPTED", "PAID", "COMPLETED"] },
        },
        select: {
            id: true,
            enterprise_id: true,
            completion_requested_at: true,
            enterprise: {
                select: {
                    users: {
                        where: { role: "ENTERPRISE_MANAGER" },
                        select: { id: true },
                    },
                },
            },
        },
    },
} satisfies Prisma.quotation_requestsSelect;

export type QuotationRequestDetailsRecord = Prisma.quotation_requestsGetPayload<{ select: typeof quotationRequestDetailsSelect }>;

export class QuotationRequestDetailsMapper {
  static toEntity(data: QuotationRequestDetailsRecord): QuotationRequestDetailsEntity {
    return {
      id: data.id,
      productName: data.product_name,
      category: {
        id: data.category.id,
        name: data.category.name,
      },
      subCategory: {
        id: data.subcategory.id,
        name: data.subcategory.name,
      },
      quantity: data.quantity,
      budget: data.budget,
      location: data.location,
      description: data.description,
      status: data.status as QuotationRequestStatus,
      createdAt: data.created_at,
      acceptedAt: data.accepted_at,
      cancelledAt: data.cancelled_at,
      paidAt: data.paid_at,
      completedAt: data.completed_at,
      acceptedProposalId: data.proposals[0]?.id ?? null,
      acceptedEnterpriseId: data.proposals[0]?.enterprise_id ?? null,
      acceptedEnterpriseUserId: data.proposals[0]?.enterprise.users[0]?.id ?? null,
      completionRequestedAt: data.proposals[0]?.completion_requested_at ?? null,
    };
  }
}
