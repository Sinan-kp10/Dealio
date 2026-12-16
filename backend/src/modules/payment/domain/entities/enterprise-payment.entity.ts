export type EnterprisePayoutStatus = "PENDING" | "PAID";

export interface EnterpriseFinancialOverviewQueryData {
  page: number;
  limit: number;
  search?: string;
  status?: EnterprisePayoutStatus;
}

export interface EnterpriseExportPdfQueryData {
  search?: string;
  status?: EnterprisePayoutStatus;
}

export interface EnterpriseFinancialOverviewItemEntity {
  payoutId: string;
  paymentId: string;
  customerName: string;
  proposalCode: string;
  quotationCode: string;
  dealAmount: number;
  receivable: number;
  payoutStatus: EnterprisePayoutStatus;
  isPayoutEligible: boolean;
  payoutDate: string | null;
}

export interface EnterpriseFinancialOverviewSummaryEntity {
  totalDealRevenue: number;
  receivedFromAdmin: number;
  pendingPayouts: number;
  eligibleForPayout: number;
}

export interface EnterpriseFinancialOverviewEntity {
  items: EnterpriseFinancialOverviewItemEntity[];
  summary: EnterpriseFinancialOverviewSummaryEntity;
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}
