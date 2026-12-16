import type { EnterpriseProposalDetailsEntity } from "./enterprise-proposal.entity";

export type EnterpriseAcceptedProposalStatus = "ACCEPTED" | "PAID" | "COMPLETED";

export interface EnterpriseAcceptedProposalListFiltersData {
  search?: string;
  status?: "ALL" | EnterpriseAcceptedProposalStatus;
  page?: number;
  limit?: number;
}

export interface EnterpriseAcceptedProposalItemEntity {
  id: string;
  quotationId: string;
  customerId: string;
  productName: string;
  status: EnterpriseAcceptedProposalStatus;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  deliveryTimeline: string;
  description: string;
  acceptedAt: Date;
}

export interface PaginatedEnterpriseAcceptedProposalsEntity {
  items: EnterpriseAcceptedProposalItemEntity[];
  page: number;
  limit: number;
  totalPages: number;
  total: number;
}

export interface EnterpriseAcceptedProposalDetailsEntity {
  id: string;
  quotationId: string;
  customerId: string;
  productName: string;
  status: EnterpriseAcceptedProposalStatus;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  customerPaidAmount: number;
  enterprisePayoutAmount: number;
  customer: { name: string };
  acceptedAt: Date;
  paidAt: Date | null;
  completedAt: Date | null;
  completionRequestedAt: Date | null;
  completionRejectedReason: string | null;
}

export interface EnterpriseAcceptedProposalQuotationDetailsEntity {
  quotation: {
    id: string;
    productName: string;
    category: { id: string; name: string };
    subCategory: { id: string; name: string };
    quantity: number;
    budget: number | null;
    location: string | null;
    description: string;
    status: string;
    createdAt: Date;
  };
  proposal: EnterpriseProposalDetailsEntity;
}
