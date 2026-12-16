import { Prisma } from "../../../../../generated/prisma/client";
import type {
    EnterpriseAccountStatusType,
    EnterpriseDetailsEntity,
} from "../../domain/entities/user-management.entity";

export const enterpriseDetailsSelect = {
    id: true,
    enterprise_name: true,
    description: true,
    created_at: true,
    kyc: {
        select: {
            business_type: true,
            full_legal_name: true,
            document_type: true,
            document_storage_key: true,
            updated_at: true,
        },
    },
    bank_accounts: {
        select: {
            account_holder_name: true,
            account_number: true,
            ifsc_code: true,
            account_type: true,
            upi_id: true,
        },
    },
    users: {
        where: {
            role: "ENTERPRISE_MANAGER",
        },
        select: {
            id: true,
            name: true,
            email: true,
            profile_picture_key: true,
            phone: true,
            status: true,
            suspension_reason: true,
        },
    },
    category: {
        select: {
            id: true,
            name: true,
        },
    },
    subcategories: {
        select: {
            subcategory: {
                select: {
                    name: true,
                },
            },
        },
    },
} satisfies Prisma.enterprisesSelect;

export type EnterpriseDetailsRecord = Prisma.enterprisesGetPayload<{
    select: typeof enterpriseDetailsSelect;
}>;

export class EnterpriseDetailsMapper {
    static toEntity(record: EnterpriseDetailsRecord,stats: EnterpriseDetailsEntity["stats"]): EnterpriseDetailsEntity {
        const manager = record.users[0];
        const bank = record.bank_accounts[0];

        return {
            id: record.id,
            accountId: manager.id,
            name: record.enterprise_name,
            email: manager.email,
            avatarUrl: manager.profile_picture_key,
            status: manager.status as EnterpriseAccountStatusType,
            suspensionReason: manager.suspension_reason,
            contactPerson: manager.name,
            phone: manager.phone ?? "",
            category: record.category?.name ?? "",
            subcategories: record.subcategories.map((item) => item.subcategory.name),
            description: record.description ?? "",
            createdAt: record.created_at.toISOString(),
            stats,
            kyc: {
                businessType: record.kyc!.business_type,
                legalEntityName: record.kyc!.full_legal_name,
                documentType: record.kyc!.document_type,
                documentUrl: record.kyc!.document_storage_key,
                updatedAt: record.kyc!.updated_at.toISOString(),
            },
            bank: {
                accountHolderName: bank.account_holder_name,
                accountNumber: bank.account_number,
                ifscCode: bank.ifsc_code,
                accountType: bank.account_type,
                upiId: bank.upi_id,
            },
        };
    }
}
