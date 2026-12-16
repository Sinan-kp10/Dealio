import { enterprise_bank_accounts, enterprise_bank_accounts_requests } from "../../../../../generated/prisma/client";
import type {
    ActiveBankRecordEntity,
    BankRecordRequestEntity,
} from "../../domain/entities/enterprise-bank-record.entity";

export class EnterpriseBankMapper {
    static toActiveBankRecordEntity(record : enterprise_bank_accounts): ActiveBankRecordEntity {
        return {
            id: record.id,
            accountHolderName: record.account_holder_name,
            bankAccountNumber: record.account_number,
            ifscCode : record.ifsc_code,
            accountType : record.account_type,
            upiId : record.upi_id ?? null,
            verifiedAt: record.verified_at ?? null,
        };
    }

    static toRequestEntity(record: enterprise_bank_accounts_requests): BankRecordRequestEntity {
        return {
            id: record.id,
            accountHolderName: record.account_holder_name,
            bankAccountNumber: record.account_number,
            ifscCode : record.ifsc_code,
            accountType : record.account_type,
            upiId : record.upi_id ?? null,
            status: record.status,
            rejectionReason: record.rejection_reason ?? null,
            verifiedAt: record.verified_at ?? null,
        };
    }
}