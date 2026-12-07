import { Prisma } from "../../../../../generated/prisma/client";
import { EnterpriseOpenQuotationDto } from "../../application/dto/enterprise-dashboard.dto";

export const enterpriseOpenQuotationSelect = {
    id: true,
    quotation_code: true,
    product_name: true,
    quantity: true,
    created_at: true,
} satisfies Prisma.quotation_requestsSelect;

export type EnterpriseOpenQuotationRecord = Prisma.quotation_requestsGetPayload<{select: typeof enterpriseOpenQuotationSelect;}>;

export class EnterpriseDashboardMapper {
    static toOpenQuotationDto(record: EnterpriseOpenQuotationRecord): EnterpriseOpenQuotationDto {
        return {
            id: record.id,
            quotationCode: record.quotation_code,
            productName: record.product_name,
            quantity: record.quantity,
            requestedDate: record.created_at.toISOString(),
        };
    }
}
