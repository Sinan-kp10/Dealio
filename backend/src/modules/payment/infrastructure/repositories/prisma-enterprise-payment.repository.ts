import { Prisma } from "../../../../../generated/prisma/client";
import { prisma } from "../../../../infrastructure/database/prisma/prisma-client";
import { EnterpriseExportPdfQueryDto } from "../../application/dto/enterprise-export-pdf.dto";
import { EnterpriseFinancialOverviewItemDto, EnterpriseFinancialOverviewQueryDto, EnterpriseFinancialOverviewResponseDto } from "../../application/dto/enterprise-financial-overview.dto";
import { IEnterprisePaymentRepository } from "../../domain/repositories/enterprise-payment.repository";
import { EnterprisePaymentMapper, enterprisePaymentSelect } from "../mappers/enterprise-payment.mapper";

export class PrismaEnterprisePaymentRepository implements IEnterprisePaymentRepository {
    findEnterpriseIdByUserId = async (userId: string): Promise<string | null> => {
        const user = await prisma.users.findUnique({
            where: { id: userId },
            select: { enterprise_id: true },
        });
        return user?.enterprise_id ?? null;
    };

    private buildWhere = (enterpriseId: string, query: EnterpriseExportPdfQueryDto): Prisma.enterprise_payoutsWhereInput => {
        const searchTerm = query.search?.trim();

        return {
            enterprise_id: enterpriseId,
            ...(query.status ? { status: query.status } : {}),
            ...(searchTerm
                ? {
                    payment: {
                        OR: [
                            { customer: { name: { contains: searchTerm, mode: "insensitive" } } },
                            { proposal: { proposal_code: { contains: searchTerm, mode: "insensitive" } } },
                            { quotation: { quotation_code: { contains: searchTerm, mode: "insensitive" } } },
                        ],
                    },
                  }
                : {}),
        };
    };

    findFinancialOverview = async (enterpriseId: string, query: EnterpriseFinancialOverviewQueryDto): Promise<EnterpriseFinancialOverviewResponseDto> => {
        const { page, limit } = query;
        const skip = (page - 1) * limit;
        const filteredWhere = this.buildWhere(enterpriseId, query);

        const [records, total, overallTotals, paidTotals, pendingTotals, eligibleTotals] =
            await Promise.all([
                prisma.enterprise_payouts.findMany({
                    where: filteredWhere,
                    select: enterprisePaymentSelect,
                    orderBy: { created_at: "desc" },
                    skip,
                    take: limit,
                }),
                prisma.enterprise_payouts.count({ where: filteredWhere }),
                prisma.enterprise_payouts.aggregate({
                    where: { enterprise_id: enterpriseId },
                    _sum: { enterprise_payable: true },
                }),
                prisma.enterprise_payouts.aggregate({
                    where: { enterprise_id: enterpriseId, status: "PAID" },
                    _sum: { enterprise_payable: true },
                }),
                prisma.enterprise_payouts.aggregate({
                    where: { enterprise_id: enterpriseId, status: "PENDING" },
                    _sum: { enterprise_payable: true },
                }),
                prisma.enterprise_payouts.aggregate({
                    where: {
                        enterprise_id: enterpriseId,
                        status: "PENDING",
                        payment: { proposal: { status: "COMPLETED" } },
                    },
                    _sum: { enterprise_payable: true },
                }),
            ]);

        return {
            items: records.map(EnterprisePaymentMapper.toDto),
            summary: {
                totalDealRevenue: Number(overallTotals._sum.enterprise_payable ?? 0),
                receivedFromAdmin: Number(paidTotals._sum.enterprise_payable),
                pendingPayouts: Number(pendingTotals._sum.enterprise_payable),
                eligibleForPayout: Number(eligibleTotals._sum.enterprise_payable),
            },
            pagination: {
                total,
                page,
                limit,
                totalPages: Math.max(1, Math.ceil(total / limit)),
            },
        };
    };

    findFinancialOverviewForExport = async (enterpriseId: string, query: EnterpriseExportPdfQueryDto): Promise<EnterpriseFinancialOverviewItemDto[]> => {
        const where = this.buildWhere(enterpriseId, query);
        const records = await prisma.enterprise_payouts.findMany({
            where,
            select: enterprisePaymentSelect,
            orderBy: { created_at: "desc" },
        });

        return records.map(EnterprisePaymentMapper.toDto);
    };
}
