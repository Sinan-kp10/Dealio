import { Prisma } from "../../../../../generated/prisma/client";
import { prisma } from "../../../../infrastructure/database/prisma/prisma-client";
import {
    AdminPaymentExportQueryDto,
    AdminPaymentListItemDto,
    AdminPaymentListQueryDto,
    AdminPaymentListResponseDto,
} from "../../application/dto/admin-payment.dto";
import { IAdminPaymentRepository } from "../../domain/repositories/admin-payment.repository";
import { AdminPaymentDetailsResponseDto } from "../../application/dto/admin-payment-details.dto";
import { RecordPayoutRepositoryDto } from "../../application/dto/record-payout.dto";
import {
    AdminPaymentDetailsMapper,
    adminPaymentDetailsSelect,
} from "../mappers/admin-payment-details.mapper";
import { AdminPaymentMapper, adminPaymentSelect } from "../mappers/admin-payment.mapper";

export class PrismaAdminPaymentRepository implements IAdminPaymentRepository {
    private buildWhere = (query: AdminPaymentExportQueryDto): Prisma.enterprise_payoutsWhereInput => {
        const { search, status, fromDate, toDate } = query;
        const searchTerm = search?.trim();

        return {
            ...(status ? { status } : {}),
            ...(fromDate || toDate
                ? {
                    created_at: {
                        ...(fromDate ? { gte: new Date(`${fromDate}T00:00:00.000Z`) } : {}),
                        ...(toDate ? { lte: new Date(`${toDate}T23:59:59.999Z`) } : {}),
                    },
                  }
                : {}),
            ...(searchTerm
                ? {
                    payment: {
                        OR: [
                            { transaction_code: { contains: searchTerm, mode: "insensitive" } },
                            { customer: { email: { contains: searchTerm, mode: "insensitive" } } },
                            { proposal: { proposal_code: { contains: searchTerm, mode: "insensitive" } } },
                            { quotation: { quotation_code: { contains: searchTerm, mode: "insensitive" } } },
                        ],
                    },
                  }
                : {}),
        };
    };

    findAdminPayments = async (query: AdminPaymentListQueryDto): Promise<AdminPaymentListResponseDto> => {
        const { page, limit } = query;
        const where = this.buildWhere(query);

        const skip = (page - 1) * limit;

        const [records, filteredTotal, overallTotals, paidTotals, pendingTotals] =
            await Promise.all([
                prisma.enterprise_payouts.findMany({
                    where,
                    select: adminPaymentSelect,
                    orderBy: { created_at: "desc" },
                    skip,
                    take: limit,
                }),
                prisma.enterprise_payouts.count({ where }),
                prisma.enterprise_payouts.aggregate({
                    _sum: {
                        amount: true,
                        platform_revenue: true,
                    },
                }),
                prisma.enterprise_payouts.aggregate({
                    where: { status: "PAID" },
                    _sum: { enterprise_payable: true },
                }),
                prisma.enterprise_payouts.aggregate({
                    where: { status: "PENDING" },
                    _sum: { enterprise_payable: true },
                }),
            ]);

        return {
            items: records.map(AdminPaymentMapper.toItemDto),
            summary: {
                totalCollected: Number(overallTotals._sum.amount ?? 0),
                paidToEnterprises: Number(paidTotals._sum.enterprise_payable ?? 0),
                pendingPayouts: Number(pendingTotals._sum.enterprise_payable ?? 0),
                platformRevenue: Number(overallTotals._sum.platform_revenue ?? 0),
            },
            pagination: {
                total: filteredTotal,
                page,
                limit,
                totalPages: Math.max(1, Math.ceil(filteredTotal / limit)),
            },
        };
    };

    findAdminPaymentsForExport = async (query: AdminPaymentExportQueryDto): Promise<AdminPaymentListItemDto[]> => {
        const where = this.buildWhere(query);
        const records = await prisma.enterprise_payouts.findMany({
            where,
            select: adminPaymentSelect,
            orderBy: { created_at: "desc" },
        });

        return records.map(AdminPaymentMapper.toItemDto);
    };

    findAdminPaymentDetailsById = async (paymentId: string): Promise<AdminPaymentDetailsResponseDto | null> => {
        const record = await prisma.payments.findUnique({
            where: { id: paymentId },
            select: adminPaymentDetailsSelect,
        });

        if (!record) {
            return null;
        }

        return AdminPaymentDetailsMapper.toDto(record);
    };

    recordPayout = async (data: RecordPayoutRepositoryDto): Promise<void> => {
        await prisma.enterprise_payouts.update({
            where: { payment_id: data.paymentId },
            data: {
                status: "PAID",
                transfer_method: data.transferMethod,
                payout_reference: data.payoutReference,
                paid_at: data.paidAt,
                receipt_key: data.receiptKey ?? null,
            },
        });
    };
}
