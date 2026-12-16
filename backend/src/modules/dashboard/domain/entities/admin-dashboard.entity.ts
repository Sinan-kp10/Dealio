export interface AdminDashboardDataEntity {
  payoutGroups: {
    status: string;
    platformRevenue: number;
    enterprisePayable: number;
  }[];
  totalCustomers: number;
  totalEnterprises: number;
  monthlyRevenue: {
    month: Date;
    revenue: number;
  }[];
  topCategories: {
    name: string;
    deals: number;
  }[];
  topEnterprises: {
    name: string;
    deals: number;
    revenue: number;
  }[];
  pendingApprovals: {
    id: string;
    companyName: string;
    submittedAt: string;
  }[];
}
