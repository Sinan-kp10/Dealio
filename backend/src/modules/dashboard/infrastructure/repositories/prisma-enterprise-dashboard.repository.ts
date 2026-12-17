import { prisma } from "../../../../infrastructure/database/prisma/prisma-client";
import type { EnterpriseDashboardDataEntity } from "../../domain/entities/enterprise-dashboard.entity";
import { IEnterpriseDashboardRepository } from "../../domain/repositories/enterprise-dashboard.repository";
import { EnterpriseDashboardMapper, enterpriseOpenQuotationSelect } from "../mappers/enterprise-dashboard.mapper";

export class PrismaEnterpriseDashboardRepository implements IEnterpriseDashboardRepository {
    findEnterpriseIdByUserId = async (userId: string): Promise<string | null> => {
        const user = await prisma.users.findUnique({
            where: { id: userId },
            select: { enterprise_id: true },
        });
        return user?.enterprise_id ?? null;
    };

    findDashboardData = async (enterpriseId: string, year?: number): Promise<EnterpriseDashboardDataEntity> => {
        const chartYear = year ?? new Date().getFullYear();
        const startOfChartYear = new Date(chartYear, 0, 1, 0, 0, 0, 0);
        const endOfChartYear = new Date(chartYear, 11, 31, 23, 59, 59, 999);

        const dateFilter = year
            ? { created_at: { gte: startOfChartYear, lte: endOfChartYear } }
            : {};

        const [payoutGroups, proposalGroups, yearlyProposals, openQuotations] = await Promise.all([
            prisma.enterprise_payouts.groupBy({
                by: ["status"],
                where: { enterprise_id: enterpriseId, ...dateFilter },
                _sum: { enterprise_payable: true },
            }),
            prisma.proposals.groupBy({
                by: ["status"],
                where: { enterprise_id: enterpriseId, ...dateFilter },
                _count: { _all: true },
            }),
            prisma.proposals.findMany({
                where: {
                    enterprise_id: enterpriseId,
                    status: { in: ["PAID", "COMPLETED"] },
                    created_at: { gte: startOfChartYear, lte: endOfChartYear },
                },
                select: {
                    total_amount: true,
                    created_at: true,
                    payments: {
                        where: { status: "PAID" },
                        select: { amount: true },
                    },
                },
            }),
            prisma.quotation_requests.findMany({
                where: {
                    status: "PENDING",
                    proposals: { none: { enterprise_id: enterpriseId } },
                },
                select: enterpriseOpenQuotationSelect,
                orderBy: { created_at: "desc" },
                take: 5,
            }),
        ]);

        return {
            payoutGroups: payoutGroups.map((g) => ({
                status: g.status,
                amount: Number(g._sum.enterprise_payable ?? 0),
            })),
            proposalGroups: proposalGroups.map((g) => ({
                status: g.status,
                count: g._count._all,
            })),
            yearlyProposals: yearlyProposals.map((p) => ({
                totalAmount: Number(p.total_amount),
                createdAt: p.created_at,
                paidAmount: p.payments.reduce((sum, pay) => sum + Number(pay.amount), 0),
            })),
            openQuotations: openQuotations.map(EnterpriseDashboardMapper.toOpenQuotationEntity),
        };
    };
}
