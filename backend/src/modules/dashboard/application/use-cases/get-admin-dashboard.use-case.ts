import { IUseCase } from "../../../../shared/application/base.usecase";
import { IAdminDashboardRepository } from "../../domain/repositories/admin-dashboard.repository";
import {
    AdminDashboardQueryDto,
    AdminDashboardResponseDto,
    AdminMonthlyRevenueDto,
} from "../dto/admin-dashboard.dto";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const PLATFORM_START_YEAR = 2026;

export class GetAdminDashboardUseCase implements IUseCase<AdminDashboardQueryDto, AdminDashboardResponseDto> {
    constructor(private readonly adminDashboardRepository: IAdminDashboardRepository) {}

    execute = async (input: AdminDashboardQueryDto): Promise<AdminDashboardResponseDto> => {
        const data = await this.adminDashboardRepository.findDashboardData(input.year);

        let platformRevenue = 0;
        let pendingPayouts = 0;
        for (const group of data.payoutGroups) {
            platformRevenue += group.platformRevenue;
            if (group.status === "PENDING") {
                pendingPayouts = group.enterprisePayable;
            }
        }

        const monthlyRevenue: AdminMonthlyRevenueDto[] = MONTHS.map((month) => ({
            month,
            revenue: 0,
        }));

        for (const row of data.monthlyRevenue) {
            monthlyRevenue[row.month.getMonth()].revenue += row.revenue;
        }

        const maxCategoryDeals = data.topCategories[0]?.deals ?? 0;
        const topCategories = data.topCategories.map((cat) => ({
            name: cat.name,
            deals: cat.deals,
            percent: maxCategoryDeals > 0 ? Math.round((cat.deals / maxCategoryDeals) * 100) : 0,
        }));

        const topEnterprises = data.topEnterprises.map((ent, index) => ({
            rank: index + 1,
            name: ent.name,
            deals: ent.deals,
            revenue: ent.revenue,
        }));

        const currentYear = new Date().getFullYear();
        
        const endYear = Math.max(PLATFORM_START_YEAR, currentYear) + 2;
        const availableYears: number[] = [];
        for (let y = PLATFORM_START_YEAR; y <= endYear; y++) {
            availableYears.push(y);
        }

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
            pendingApprovals: data.pendingApprovals,
            availableYears,
        };
    };
}
