import { prisma } from "../../../../infrastructure/database/prisma/prisma-client";
import type { AdminDashboardDataEntity } from "../../domain/entities/admin-dashboard.entity";
import { IAdminDashboardRepository } from "../../domain/repositories/admin-dashboard.repository";
import { AdminDashboardMapper, adminPendingApprovalSelect } from "../mappers/admin-dashboard.mapper";

export class PrismaAdminDashboardRepository implements IAdminDashboardRepository {
    findDashboardData = async (year?: number): Promise<AdminDashboardDataEntity> => {
        const chartYear = year ?? new Date().getFullYear();
        const startOfChartYear = new Date(chartYear, 0, 1, 0, 0, 0, 0);
        const endOfChartYear = new Date(chartYear, 11, 31, 23, 59, 59, 999);

        const dateFilter = year
            ? { created_at: { gte: startOfChartYear, lte: endOfChartYear } }
            : {};

        const [
            payoutGroups,
            totalCustomers,
            totalEnterprises,
            yearlyPayouts,
            topEnterpriseGroups,
            topCategoryGroups,
            pendingApprovals,
        ] = await Promise.all([
            prisma.enterprise_payouts.groupBy({
                by: ["status"],
                where: { ...dateFilter },
                _sum: { platform_revenue: true, enterprise_payable: true },
            }),
            prisma.users.count({
                where: { role: "CUSTOMER", ...dateFilter },
            }),
            prisma.enterprises.count({
                where: { ...dateFilter },
            }),
            prisma.enterprise_payouts.groupBy({
                by: ["created_month"],
                where: {
                    created_month: { gte: startOfChartYear, lte: endOfChartYear },
                },
                _sum: { platform_revenue: true },
            }),
            prisma.enterprise_payouts.groupBy({
                by: ["enterprise_id"],
                where: { ...dateFilter },
                _sum: { enterprise_payable: true },
                _count: { _all: true },
                orderBy: { _sum: { enterprise_payable: "desc" } },
                take: 3,
            }),
            prisma.quotation_requests.groupBy({
                by: ["category_id"],
                where: { status: { in: ["PAID", "COMPLETED"] }, ...dateFilter },
                _count: { _all: true },
                orderBy: { _count: { category_id: "desc" } },
                take: 6,
            }),
            prisma.enterprises.findMany({
                where: {
                    OR: [{ kyc_status: "PENDING" }, { bank_status: "PENDING" }],
                },
                select: adminPendingApprovalSelect,
                orderBy: { created_at: "desc" },
                take: 3,
            }),
        ]);

        const enterpriseIds = topEnterpriseGroups.map((g) => g.enterprise_id);
        const categoryIds = topCategoryGroups.map((g) => g.category_id);

        const [enterprises, categories] = await Promise.all([
            enterpriseIds.length
                ? prisma.enterprises.findMany({
                      where: { id: { in: enterpriseIds } },
                      select: { id: true, enterprise_name: true },
                  })
                : [],
            categoryIds.length
                ? prisma.categories.findMany({
                      where: { id: { in: categoryIds } },
                      select: { id: true, name: true },
                  })
                : [],
        ]);

        const enterpriseNameById = new Map(enterprises.map((e) => [e.id, e.enterprise_name]));
        const categoryNameById = new Map(categories.map((c) => [c.id, c.name]));

        return {
            payoutGroups: payoutGroups.map((g) => ({
                status: g.status,
                platformRevenue: Number(g._sum.platform_revenue ?? 0),
                enterprisePayable: Number(g._sum.enterprise_payable ?? 0),
            })),
            totalCustomers,
            totalEnterprises,
            monthlyRevenue: yearlyPayouts.map((g) => ({
                month: g.created_month,
                revenue: Number(g._sum.platform_revenue ?? 0),
            })),
            topCategories: topCategoryGroups.map((g) => ({
                name: categoryNameById.get(g.category_id) ?? "Category",
                deals: g._count._all,
            })),
            topEnterprises: topEnterpriseGroups.map((g) => ({
                name: enterpriseNameById.get(g.enterprise_id) ?? "Enterprise",
                deals: g._count._all,
                revenue: Number(g._sum.enterprise_payable ?? 0),
            })),
            pendingApprovals: pendingApprovals.map(AdminDashboardMapper.toPendingApprovalEntity),
        };
    };
}
