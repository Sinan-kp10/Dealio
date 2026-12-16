export type UserRoleType = "ADMIN" | "CUSTOMER" | "ENTERPRISE_MANAGER";
export type AccountStatusType = "ACTIVE" | "SUSPENDED";
export type EnterpriseAccountStatusType = "ACTIVE" | "SUSPENDED" | "PENDING" | "REJECTED";

export interface CustomerListItemEntity {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: UserRoleType;
  status: AccountStatusType;
  createdAt: Date;
  suspendedAt: Date | null;
  suspensionReason: string | null;
}

export interface CustomerListFiltersData {
  search?: string;
  status?: AccountStatusType;
  page: number;
  limit: number;
}

export interface PaginatedCustomerEntity {
  items: CustomerListItemEntity[];
  page: number;
  limit: number;
  totalPages: number;
}

export interface EnterpriseListItemEntity {
  id: string;
  enterpriseId: string;
  enterpriseName: string;
  email: string;
  phone: string | null;
  category: string | null;
  status: AccountStatusType;
  createdAt: Date;
  suspendedAt: Date | null;
  suspensionReason: string | null;
}

export interface EnterpriseListFiltersData {
  search?: string;
  status?: AccountStatusType;
  category?: string;
  page: number;
  limit: number;
}

export interface PaginatedEnterprisesEntity {
  items: EnterpriseListItemEntity[];
  page: number;
  limit: number;
  totalPages: number;
}

export interface CustomerDetailsEntity {
  id: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  phone: string | null;
  isPhoneVerified: boolean;
  status: AccountStatusType;
  suspensionReason: string | null;
  createdAt: string;
  stats: {
    totalQuotationsRequested: number;
    totalQuotationsCompleted: number;
    totalPaidAmount: number;
  };
  recentQuotations: {
    id: string;
    quotationCode: string;
    status: string;
    createdAt: string;
  }[];
  recentPayments: {
    id: string;
    transactionCode: string;
    amount: number;
    status: string;
    createdAt: string;
  }[];
}

export interface EnterpriseDetailsEntity {
  id: string;
  accountId: string;
  name: string;
  email: string;
  avatarUrl: string | null;
  status: EnterpriseAccountStatusType;
  suspensionReason: string | null;
  contactPerson: string;
  phone: string;
  category: string;
  subcategories: string[];
  description: string;
  createdAt: string;
  stats: {
    totalProposalsCreated: number;
    totalProposalsAccepted: number;
    completedDealValue: number;
  };
  kyc: {
    businessType: string;
    legalEntityName: string;
    documentType: string;
    documentUrl: string;
    updatedAt: string;
  };
  bank: {
    accountHolderName: string;
    accountNumber: string;
    ifscCode: string;
    accountType: string;
    upiId: string | null;
  };
}
