export type VerificationStatus = "PENDING" | "VERIFIED" | "REJECTED";

export interface PendingEnterpriseItemEntity {
  id: string;
  enterpriseName: string;
  contactPerson: string;
  email: string;
  phone: string | null;
  categoryName: string | null;
  createdAt: Date;
}

export interface PendingEnterpriseFiltersData {
  search?: string;
  category?: string;
  page: number;
  limit: number;
}

export interface PaginatedPendingEnterprisesEntity {
  items: PendingEnterpriseItemEntity[];
  page: number;
  limit: number;
  totalPages: number;
  total: number;
}

export interface EnterpriseApprovalDetailsEntity {
  companyInfo: {
    enterpriseId: string;
    enterpriseName: string;
    contactPerson: string;
    email: string;
    phone: string | null;
    phoneVerified: boolean;
    category: { id: string; name: string } | null;
    subcategories: { id: string; name: string }[];
    description: string | null;
    createdAt: Date;
  };
  kyc: {
    id: string;
    enterpriseId: string;
    businessType: string;
    legalName: string;
    documentType: string;
    documentKey: string;
    documentUrl?: string | null;
    status: VerificationStatus;
    rejectionReason: string | null;
    createdAt: Date;
  } | null;
  bankAccount: {
    id: string;
    enterpriseId: string;
    accountHolderName: string;
    accountNumber: string;
    ifscCode: string;
    accountType: string;
    upiId: string | null;
    status: VerificationStatus;
    rejectionReason: string | null;
    createdAt: Date;
  } | null;
}
