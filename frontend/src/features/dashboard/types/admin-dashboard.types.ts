export interface AdminDashboardSummary {
    platformRevenue: number;
    totalCustomers: number;
    totalEnterprises: number;
    pendingPayouts: number;
}

export interface AdminMonthlyRevenue {
    month: string;
    revenue: number;
}

export interface AdminTopCategory {
    name: string;
    deals: number;
    percent: number;
}

export interface AdminTopEnterprise {
    rank: number;
    name: string;
    deals: number;
    revenue: number;
}

export interface AdminPendingApproval {
    id: string;
    companyName: string;
    submittedAt: string;
}

export interface AdminDashboardResponse {
    summary: AdminDashboardSummary;
    monthlyRevenue: AdminMonthlyRevenue[];
    topCategories: AdminTopCategory[];
    topEnterprises: AdminTopEnterprise[];
    pendingApprovals: AdminPendingApproval[];
    availableYears: number[];
}
