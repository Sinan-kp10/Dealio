export type EnterpriseProposalStatus =
  | "PENDING"
  | "ACCEPTED"
  | "PAID"
  | "COMPLETED"
  | "REJECTED"
  | "WITHDRAWN";

export interface QuotationBasicInfoEntity {
  status: string;
  customerId: string;
  productName: string;
}

export interface EnterpriseProposalDetailsEntity {
  id: string;
  itemName: string;
  description: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
  deliveryTimeline: string;
  warrantyCoverage: string;
  replacementPolicy: string;
  additionalNotes: string | null;
  status: EnterpriseProposalStatus;
  createdAt: Date;
}

export interface ProposalWithQuotationInfoEntity {
  status: EnterpriseProposalStatus;
  enterpriseId: string;
  quotationStatus: string;
}

export interface CreateProposalData {
  quotationId: string;
  userId: string;
  itemName: string;
  description: string;
  quantity: number;
  unitPrice: number;
  deliveryTimeline: string;
  warrantyCoverage: string;
  replacementPolicy: string;
  additionalNotes?: string | null;
}
