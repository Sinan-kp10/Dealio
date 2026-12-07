import { prisma } from "../../../../infrastructure/database/prisma/prisma-client";
import { EnterpriseDashboardRawDataDto } from "../../application/dto/enterprise-dashboard.dto";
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

    findDashboardData = async (enterpriseId: string, year: number): Promise<EnterpriseDashboardRawDataDto> => {
        const startOfYear = new Date(Date.UTC(year, 0, 1, 0, 0, 0));
        const endOfYear = new Date(Date.UTC(year, 11, 31, 23, 59, 59, 999));

        const [
            totalRevenueAgg,
            pendingPayoutsAgg,
            completedProposals,
            proposalsSubmitted,
            acceptedProposals,
            pendingProposals,
            rejectedProposals,
            yearlyProposals,
            openQuotations,
        ] = await Promise.all([
            prisma.enterprise_payouts.aggregate({
                where: { enterprise_id: enterpriseId },
                _sum: { enterprise_payable: true },
            }),
            prisma.enterprise_payouts.aggregate({
                where: { enterprise_id: enterpriseId, status: "PENDING" },
                _sum: { enterprise_payable: true },
            }),
            prisma.proposals.count({
                where: { enterprise_id: enterpriseId, status: "COMPLETED" },
            }),
            prisma.proposals.count({
                where: { enterprise_id: enterpriseId, status: { not: "WITHDRAWN" } },
            }),
            prisma.proposals.count({
                where: { enterprise_id: enterpriseId, status: { in: ["ACCEPTED", "PAID"] } },
            }),
            prisma.proposals.count({
                where: { enterprise_id: enterpriseId, status: "PENDING" },
            }),
            prisma.proposals.count({
                where: { enterprise_id: enterpriseId, status: "REJECTED" },
            }),
            prisma.proposals.findMany({
                where: {
                    enterprise_id: enterpriseId,
                    created_at: { gte: startOfYear, lte: endOfYear },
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
            totalRevenue: Number(totalRevenueAgg._sum.enterprise_payable),
            pendingPayouts: Number(pendingPayoutsAgg._sum.enterprise_payable),
            completedProposals,
            proposalsSubmitted,
            acceptedProposals,
            pendingProposals,
            rejectedProposals,
            yearlyProposals: yearlyProposals.map((p) => ({
                totalAmount: Number(p.total_amount),
                createdAt: p.created_at,
                paidAmount: p.payments.reduce((sum, pay) => sum + Number(pay.amount), 0),
            })),
            openQuotations: openQuotations.map(EnterpriseDashboardMapper.toOpenQuotationDto),
        };
    };
}
