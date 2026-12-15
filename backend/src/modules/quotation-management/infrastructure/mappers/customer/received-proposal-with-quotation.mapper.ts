import { Prisma } from "../../../../../../generated/prisma/client";
import type {
    CustomerProposalStatus,
    ReceivedProposalWithQuotationEntity,
} from "../../../domain/entities/customer/customer-proposal.entity";

export const receivedProposalWithQuotationSelect = {
    id: true,
    quotation_id: true,
    enterprise_id: true,
    status: true,
    quotation: {
        select: {
            customer_id: true,
            product_name: true,
            status: true,
        },
    },
} satisfies Prisma.proposalsSelect;

export type ReceivedProposalWithQuotationRecord = Prisma.proposalsGetPayload<{ select: typeof receivedProposalWithQuotationSelect }>;

export class ReceivedProposalWithQuotationMapper {
    static toEntity(data: ReceivedProposalWithQuotationRecord): ReceivedProposalWithQuotationEntity {
        return {
            id: data.id,
            quotationId: data.quotation_id,
            enterpriseId: data.enterprise_id,
            status: data.status as CustomerProposalStatus,
            customerId: data.quotation.customer_id,
            productName: data.quotation.product_name,
            quotationStatus: data.quotation.status,
        };
    }
}
