export type CustomerProposalStatus = "PENDING" | "ACCEPTED" | "PAID" | "COMPLETED" | "REJECTED";

export interface ReceivedProposalWithQuotationEntity {
  id: string;
  quotationId: string;
  enterpriseId: string;
  status: CustomerProposalStatus;
  quotationStatus: string;
  customerId: string;
  productName: string;
}

export interface GetReceivedProposalsQueryData {
  page?: number;
  limit?: number;
  search?: string;
  status?: CustomerProposalStatus;
}

export interface CustomerReceivedProposalItemEntity {
  id: string;
  quotationId: string;
  enterprise: {
    id: string;
    name: string;
  };
  itemName: string;
  description: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  deliveryTimeline: string;
  status: CustomerProposalStatus;
  createdAt: Date;
}

export interface PaginatedCustomerReceivedProposalsEntity {
  items: CustomerReceivedProposalItemEntity[];
  page: number;
  limit: number;
  totalPages: number;
  total: number;
}

export interface ReceivedProposalDetailsEntity {
  id: string;
  quotationId: string;
  quotationStatus: string;
  enterprise: {
    id: string;
    name: string;
  };
  itemName: string;
  description: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  deliveryTimeline: string;
  warrantyCoverage: string;
  replacementPolicy: string;
  additionalNotes: string | null;
  status: CustomerProposalStatus;
  createdAt: Date;
}

export interface ProposalComparisonDataEntity {
  quotation: {
    productName: string;
    description: string;
    quantity: number;
    budget: number | null;
    location: string | null;
  };
  proposals: {
    id: string;
    enterprise: {
      id: string;
      name: string;
    };
    itemName: string;
    description: string;
    quantity: number;
    unitPrice: number;
    totalAmount: number;
    deliveryTimeline: string;
    warrantyCoverage: string;
    replacementPolicy: string;
    additionalNotes: string | null;
  }[];
}
