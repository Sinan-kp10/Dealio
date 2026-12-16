export type QuotationRequestStatus =
  | "PENDING"
  | "PROPOSAL_RECEIVED"
  | "ACCEPTED"
  | "PAID"
  | "COMPLETED"
  | "CANCELLED";

export interface CreateQuotationRequestData {
  userId: string;
  productName: string;
  categoryId: string;
  subCategoryId: string;
  quantity: number;
  budget?: number | null;
  location: string | null;
  description: string;
  expiryDate?: Date | null;
}

export interface QuotationListFiltersData {
  search?: string;
  categoryId?: string;
  status?: QuotationRequestStatus | "ALL";
  page?: number;
  limit?: number;
}

export interface QuotationRequestListItemEntity {
  id: string;
  productName: string;
  category: { id: string; name: string };
  subCategory: { id: string; name: string };
  quantity: number;
  description: string;
  status: QuotationRequestStatus;
  createdAt: Date;
  acceptedEnterpriseId: string | null;
}

export interface PaginatedQuotationEntity {
  items: QuotationRequestListItemEntity[];
  page: number;
  limit: number;
  totalPages: number;
  total: number;
}

export interface QuotationRequestDetailsEntity {
  id: string;
  productName: string;
  category: { id: string; name: string };
  subCategory: { id: string; name: string };
  quantity: number;
  budget: number | null;
  location: string | null;
  description: string;
  status: QuotationRequestStatus;
  createdAt: Date;
  acceptedAt: Date | null;
  cancelledAt: Date | null;
  paidAt: Date | null;
  completedAt: Date | null;
  acceptedProposalId: string | null;
  acceptedEnterpriseId: string | null;
  acceptedEnterpriseUserId: string | null;
  completionRequestedAt: Date | null;
}
