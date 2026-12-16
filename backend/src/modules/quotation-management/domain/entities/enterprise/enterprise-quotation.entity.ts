import type { EnterpriseProposalDetailsEntity } from "./enterprise-proposal.entity";

export type AvailableQuotationStatus = "OPEN" | "PROPOSAL_SENT" | "CLOSED" | "CANCELLED";

export interface AvailableQuotationListFiltersData {
  search?: string;
  status?: "ALL" | AvailableQuotationStatus;
  page?: number;
  limit?: number;
}

export interface AvailableQuotationItemEntity {
  id: string;
  customerId: string;
  productName: string;
  subCategory: { id: string; name: string };
  quantity: number;
  description: string;
  status: AvailableQuotationStatus;
  createdAt: Date;
}

export interface PaginatedAvailableQuotationsEntity {
  items: AvailableQuotationItemEntity[];
  page: number;
  limit: number;
  totalPages: number;
  total: number;
}

export interface AvailableQuotationDetailsEntity {
  id: string;
  customerId: string;
  productName: string;
  category: { id: string; name: string };
  subCategory: { id: string; name: string };
  quantity: number;
  budget: number | null;
  location: string | null;
  description: string;
  status: AvailableQuotationStatus;
  createdAt: Date;
  proposal: EnterpriseProposalDetailsEntity | null;
}
