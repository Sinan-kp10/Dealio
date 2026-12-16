export type AdminPayoutStatus = "PENDING" | "PAID";

export interface AdminPaymentListQueryData {
  page: number;
  limit: number;
  search?: string;
  status?: AdminPayoutStatus;
  fromDate?: string;
  toDate?: string;
}

export interface AdminPaymentExportQueryData {
  search?: string;
  status?: AdminPayoutStatus;
  fromDate?: string;
  toDate?: string;
}

export interface AdminPaymentListItemEntity {
  payoutId: string;
  paymentId: string;
  transactionCode: string;
  customerName: string;
  customerEmail: string;
  proposalCode: string;
  quotationCode: string;
  amount: number;
  enterprisePayable: number;
  platformRevenue: number;
  commissionRate: number;
  payoutStatus: AdminPayoutStatus;
  isPayoutEligible: boolean;
  createdAt: string;
}

export interface AdminPaymentSummaryEntity {
  totalCollected: number;
  paidToEnterprises: number;
  pendingPayouts: number;
  platformRevenue: number;
}

export interface AdminPaymentListEntity {
  items: AdminPaymentListItemEntity[];
  summary: AdminPaymentSummaryEntity;
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface AdminPaymentDetailsEntity {
  paymentId: string;
  transactionCode: string;
  paidAt: string;
  quotationCode: string;
  proposalCode: string;
  proposalStatus: string;
  customerId: string;
  enterpriseId: string;
  enterpriseUserId: string | null;
  financials: {
    amountReceived: number;
    commissionRate: number;
    platformRevenue: number;
    enterprisePayable: number;
  };
  enterpriseBank: {
    accountHolderName: string;
    accountType: string;
    accountNumber: string;
    ifscCode: string;
    upiId: string | null;
  };
  payout: {
    payoutId: string;
    status: string;
    transferMethod: string | null;
    payoutReference: string | null;
    paidAt: string | null;
    receiptUrl: string | null;
  };
}

export interface RecordPayoutData {
  paymentId: string;
  transferMethod: string;
  payoutReference: string;
  paidAt: Date;
  receiptKey?: string | null;
}
