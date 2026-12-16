export interface AdminDashboardQueryDto {
    year?: number;
}

export interface AdminDashboardSummaryDto {
    platformRevenue: number;
    totalCustomers: number;
    totalEnterprises: number;
    pendingPayouts: number;
}

export interface AdminMonthlyRevenueDto {
    month: string;
    revenue: number;
}

export interface AdminTopCategoryDto {
    name: string;
    deals: number;
    percent: number;
}

export interface AdminTopEnterpriseDto {
    rank: number;
    name: string;
    deals: number;
    revenue: number;
}

export interface AdminPendingApprovalDto {
    id: string;
    companyName: string;
    submittedAt: string;
}

export interface AdminDashboardResponseDto {
    summary: AdminDashboardSummaryDto;
    monthlyRevenue: AdminMonthlyRevenueDto[];
    topCategories: AdminTopCategoryDto[];
    topEnterprises: AdminTopEnterpriseDto[];
    pendingApprovals: AdminPendingApprovalDto[];
    availableYears: number[];
}

export interface AdminDashboardRawDataDto {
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
    pendingApprovals: AdminPendingApprovalDto[];
}
