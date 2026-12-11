import { prisma } from "../../../../infrastructure/database/prisma/prisma-client.js";
import { AiCustomerQuotationRequestsResult } from "../../domain/entities/ai-customer-quotation-request.entity.js";
import type {IAiCustomerQuotationRepository,} from "../../domain/repositories/ai-customer-quotation.repository.js";

export class PrismaAiCustomerQuotationRepository implements IAiCustomerQuotationRepository {

    getLatestQuotationRequests = async (customerId: string): Promise<AiCustomerQuotationRequestsResult> => {
        const where = {
            customer_id: customerId,
            status: { not: "CANCELLED" as const },
        };

        const [totalCount, quotationRequests] = await Promise.all([
            prisma.quotation_requests.count({ where }),

            prisma.quotation_requests.findMany({
                where,
                select: {
                    id: true,
                    quotation_code: true,
                    product_name: true,
                    quantity: true,
                    status: true,
                    created_at: true,
                },
                orderBy: {
                    created_at: "desc",
                },
                take: 3,
            }),
        ]);

        return {
            totalCount,
            hasMore: totalCount > 3,
            quotationRequests: quotationRequests.map((request) => ({
                id: request.id,
                quotationCode: request.quotation_code,
                productName: request.product_name,
                quantity: request.quantity,
                status: request.status,
                createdAt: request.created_at.toISOString(),
            })),
        };
    };
}
