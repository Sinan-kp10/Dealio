import type { enterprise_kyc, enterprise_kyc_requests } from "../../../../../generated/prisma/client";
import type { ActiveKycEntity, KycRequestEntity } from "../../domain/entities/enterprise-kyc.entity";

export class EnterpriseKycMapper {
    static toActiveKycEntity(record: enterprise_kyc): ActiveKycEntity {
        return {
            id: record.id,
            businessType: record.business_type,
            fullLegalName: record.full_legal_name,
            documentType: record.document_type,
            documentStorageKey: record.document_storage_key,
            verifiedAt: record.verified_at ?? null,
        };
    }

    static toRequestEntity(record: enterprise_kyc_requests): KycRequestEntity {
        return {
            id: record.id,
            businessType: record.business_type,
            fullLegalName: record.full_legal_name,
            documentType: record.document_type,
            documentStorageKey: record.document_storage_key,
            status: record.status,
            rejectionReason: record.rejection_reason ?? null,
            verifiedAt: record.verified_at ?? null,
        };
    }
}