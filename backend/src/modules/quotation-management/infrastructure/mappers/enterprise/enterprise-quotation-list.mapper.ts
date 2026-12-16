import { Prisma } from "../../../../../../generated/prisma/client";
import type { AvailableQuotationItemEntity } from "../../../domain/entities/enterprise/enterprise-quotation.entity";

export const enterpriseQuotationListItemSelect = {
  id: true,
  quotation_id: true,
  status: true,
  created_at: true,
  quotation: {
    select: {
      customer_id: true,
      product_name: true,
      quantity: true,
      description: true,
      subcategory: {
        select: {
          id: true,
          name: true,
        },
      },
    },
  },
} satisfies Prisma.enterprise_quotation_requestsSelect;

export type EnterpriseQuotationListItemRecord = Prisma.enterprise_quotation_requestsGetPayload<{select: typeof enterpriseQuotationListItemSelect}>;

export class EnterpriseQuotationListMapper {
  static toListItemEntity(data: EnterpriseQuotationListItemRecord): AvailableQuotationItemEntity {
    return {
      id: data.quotation_id,
      customerId: data.quotation.customer_id,
      productName: data.quotation.product_name,
      subCategory: {
        id: data.quotation.subcategory.id,
        name: data.quotation.subcategory.name,
      },
      quantity: data.quotation.quantity,
      description: data.quotation.description,
      status: data.status,
      createdAt: data.created_at,
    };
  }
}

