import { Prisma } from "../../../../../../generated/prisma/client";
import type { ProposalComparisonDataEntity } from "../../../domain/entities/customer/customer-proposal.entity";

export const proposalComparisonSelect = {
    id: true,
    customer_id: true,
    status: true,
    product_name: true,
    description: true,
    quantity: true,
    budget: true,
    location: true,
    proposals: {
        where: { status: "PENDING" },
        select: {
            id: true,
            item_name: true,
            description: true,
            quantity: true,
            unit_price: true,
            total_amount: true,
            delivery_timeline: true,
            warranty_coverage: true,
            replacement_policy: true,
            additional_notes: true,
            enterprise: {
                select: {
                    id: true,
                    enterprise_name: true,
                },
            },
        },
    },
} satisfies Prisma.quotation_requestsSelect;

export type ProposalComparisonRecord = Prisma.quotation_requestsGetPayload<{select: typeof proposalComparisonSelect}>;

export class ProposalComparisonMapper {
    static toEntity(data: ProposalComparisonRecord): ProposalComparisonDataEntity {
        return {
            quotation: {
                productName: data.product_name,
                description: data.description,
                quantity: data.quantity,
                budget: data.budget === null ? null : Number(data.budget),
                location: data.location,
            },
            proposals: data.proposals.map((proposal) => ({
                id: proposal.id,
                enterprise: {
                    id: proposal.enterprise.id,
                    name: proposal.enterprise.enterprise_name,
                },
                itemName: proposal.item_name,
                description: proposal.description,
                quantity: proposal.quantity,
                unitPrice: Number(proposal.unit_price),
                totalAmount: Number(proposal.total_amount),
                deliveryTimeline: proposal.delivery_timeline,
                warrantyCoverage: proposal.warranty_coverage,
                replacementPolicy: proposal.replacement_policy,
                additionalNotes: proposal.additional_notes,
            })),
        };
    }
}