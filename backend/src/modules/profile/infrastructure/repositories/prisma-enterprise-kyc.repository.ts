import { prisma } from "../../../../infrastructure/database/prisma/prisma-client";
import { business_type, document_type } from "../../../../../generated/prisma/client";
import type {
    ActiveKycEntity,
    KycRequestEntity,
    SaveEnterpriseKycRequestData,
} from "../../domain/entities/enterprise-kyc.entity";
import type { EnterpriseUserEntity } from "../../domain/entities/enterprise-profile.entity";
import { IEnterpriseKycRepository } from "../../domain/repositories/enterprise-kyc.repository";
import { EnterpriseKycMapper } from "../mapper/enterprise-kyc-mapper";

export class PrismaEnterpriseKycRepository implements IEnterpriseKycRepository {
    findById = async (userId: string): Promise<EnterpriseUserEntity | null> => {
        const user = await prisma.users.findUnique({
            where: { id: userId },
            select: { id: true, enterprise_id: true },
        });

        if (!user || !user.enterprise_id) return null;

        return {
            userId: user.id,
            enterpriseId: user.enterprise_id,
        };
    };

    getKycDetails = async (enterpriseId: string): Promise<{ activeKyc: ActiveKycEntity | null; pendingRequest: KycRequestEntity | null }> => {
        const [activeKyc, latestRequest] = await Promise.all([
            prisma.enterprise_kyc.findUnique({ where: { enterprise_id: enterpriseId } }),
            prisma.enterprise_kyc_requests.findFirst({
                where: { enterprise_id: enterpriseId },
                orderBy: { created_at: "desc" },
            }),
        ]);

        return {
            activeKyc: activeKyc ? EnterpriseKycMapper.toActiveKycEntity(activeKyc) : null,
            pendingRequest: latestRequest && latestRequest.status !== "VERIFIED" ? EnterpriseKycMapper.toRequestEntity(latestRequest) : null,
        };
    };

    createKycRequest = async (enterpriseId: string, data: SaveEnterpriseKycRequestData): Promise<KycRequestEntity> => {
        return await prisma.$transaction(async (tx) => {
            const kyc = await tx.enterprise_kyc_requests.create({
                data: {
                    enterprise_id: enterpriseId,
                    business_type: data.businessType as business_type,
                    full_legal_name: data.fullLegalName,
                    document_type: data.documentType as document_type,
                    document_storage_key: data.documentStorageKey,
                    status: "PENDING",
                },
            });

            await tx.enterprises.update({
                where: { id: enterpriseId },
                data: { kyc_status: "PENDING" },
            });

            return EnterpriseKycMapper.toRequestEntity(kyc);
        });
    };
}
