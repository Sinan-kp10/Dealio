export interface EnterpriseDashboardDataEntity {
  payoutGroups: {
    status: string;
    amount: number;
  }[];
  proposalGroups: {
    status: string;
    count: number;
  }[];
  yearlyProposals: {
    totalAmount: number;
    createdAt: Date;
    paidAmount: number;
  }[];
  openQuotations: {
    id: string;
    quotationCode: string;
    productName: string;
    quantity: number;
    requestedDate: string;
  }[];
}
