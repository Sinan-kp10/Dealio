import type { IAiEnterpriseQuotationRepository } from "../../domain/repositories/ai-enterprise-quotation.repository.js";
import type { AiEnterpriseQuotationRequestsResult } from "../../domain/entities/ai-enterprise-quotation-request.entity.js";
import { prisma } from "../../../../infrastructure/database/prisma/prisma-client.js";

export class PrismaAiEnterpriseQuotationRepository implements IAiEnterpriseQuotationRepository{
    async getLatestReceivedQuotationRequests(userId: string,): Promise<AiEnterpriseQuotationRequestsResult> {
        const user = await prisma.users.findUnique({
            where: { id: userId },
            select: {
                enterprise_id: true,
                role: true,
            },
        });

        if (!user || user.role !== "ENTERPRISE_MANAGER" || !user.enterprise_id) {
            return {
                totalCount: 0,
                hasMore: false,
                quotationRequests: [],
            };
        }

        const where = {
            enterprise_id: user.enterprise_id,
        };

        const [totalCount, requests] = await prisma.$transaction([
            prisma.enterprise_quotation_requests.count({ where }),
            prisma.enterprise_quotation_requests.findMany({
                where,
                orderBy: {
                    created_at: "desc",
                },
                take: 4,
                select: {
                    quotation: {
                        select: {
                            id: true,
                            quotation_code: true,
                            product_name: true,
                            quantity: true,
                            status: true,
                            created_at: true,
                        },
                    },
                },
            }),
        ]);

        return {
            totalCount,
            hasMore : totalCount > 3,
            quotationRequests: requests.slice(0, 3).map(({ quotation }) => ({
                id: quotation.id,
                quotationCode: quotation.quotation_code,
                productName: quotation.product_name,
                quantity: quotation.quantity,
                status: quotation.status,
                createdAt: quotation.created_at.toISOString(),
            })),
        };
    }
}