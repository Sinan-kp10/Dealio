import type { AdminDashboardDataEntity } from "../../domain/entities/admin-dashboard.entity";
import type { EnterpriseDashboardDataEntity } from "../../domain/entities/enterprise-dashboard.entity";
import type {
  AdminDashboardResponseDto,
  AdminMonthlyRevenueDto,
  AdminTopCategoryDto,
  AdminTopEnterpriseDto,
} from "../dto/admin-dashboard.dto";
import type {EnterpriseDashboardResponseDto,EnterpriseMonthlyRevenueDto} from "../dto/enterprise-dashboard.dto";

export class DashboardDtoMapper {
  static toAdminDashboardDto(params: {
    platformRevenue: number;
    pendingPayouts: number;
    monthlyRevenue: AdminMonthlyRevenueDto[];
    topCategories: AdminTopCategoryDto[];
    topEnterprises: AdminTopEnterpriseDto[];
    availableYears: number[];
    data: AdminDashboardDataEntity;
  }): AdminDashboardResponseDto {
    const { platformRevenue, pendingPayouts, monthlyRevenue, topCategories, topEnterprises, availableYears, data } = params;

    return {
      summary: {
        platformRevenue,
        totalCustomers: data.totalCustomers,
        totalEnterprises: data.totalEnterprises,
        pendingPayouts,
      },
      monthlyRevenue,
      topCategories,
      topEnterprises,
      pendingApprovals: data.pendingApprovals.map((item) => ({
        id: item.id,
        companyName: item.companyName,
        submittedAt: item.submittedAt,
      })),
      availableYears,
    };
  }

  static toEnterpriseDashboardDto(params: {
    totalRevenue: number;
    completedProposals: number;
    proposalsSubmitted: number;
    pendingPayouts: number;
    monthlyRevenue: EnterpriseMonthlyRevenueDto[];
    acceptedProposals: number;
    pendingProposals: number;
    rejectedProposals: number;
    availableYears: number[];
    data: EnterpriseDashboardDataEntity;
  }): EnterpriseDashboardResponseDto {
    const {
      totalRevenue,
      completedProposals,
      proposalsSubmitted,
      pendingPayouts,
      monthlyRevenue,
      acceptedProposals,
      pendingProposals,
      rejectedProposals,
      availableYears,
      data,
    } = params;

    return {
      summary: {
        totalRevenue,
        completedProposals,
        proposalsSubmitted,
        pendingPayouts,
      },
      monthlyRevenue,
      proposalStatus: {
        completed: completedProposals,
        accepted: acceptedProposals,
        pending: pendingProposals,
        rejected: rejectedProposals,
      },
      openQuotations: data.openQuotations.map((item) => ({
        id: item.id,
        quotationCode: item.quotationCode,
        productName: item.productName,
        quantity: item.quantity,
        requestedDate: item.requestedDate,
      })),
      availableYears,
    };
  }
}
