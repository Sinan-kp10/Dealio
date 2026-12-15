import { Prisma } from "../../../../../generated/prisma/client";
import type { EnterpriseDashboardDataEntity } from "../../domain/entities/enterprise-dashboard.entity";

export const enterpriseOpenQuotationSelect = {
    id: true,
    quotation_code: true,
    product_name: true,
    quantity: true,
    created_at: true,
} satisfies Prisma.quotation_requestsSelect;

export type EnterpriseOpenQuotationRecord = Prisma.quotation_requestsGetPayload<{select: typeof enterpriseOpenQuotationSelect;}>;

export class EnterpriseDashboardMapper {
    static toOpenQuotationEntity(record: EnterpriseOpenQuotationRecord): EnterpriseDashboardDataEntity["openQuotations"][number] {
        return {
            id: record.id,
            quotationCode: record.quotation_code,
            productName: record.product_name,
            quantity: record.quantity,
            requestedDate: record.created_at.toISOString(),
        };
    }
}
