import type { CustomerProfileEntity } from "../../domain/entities/customer-profile.entity.js";
import type {ActiveBankRecordEntity,BankRecordRequestEntity} from "../../domain/entities/enterprise-bank-record.entity.js";
import type {ActiveKycEntity,KycRequestEntity,} from "../../domain/entities/enterprise-kyc.entity.js";
import type { EnterpriseProfileEntity } from "../../domain/entities/enterprise-profile.entity.js";
import type {EnterpriseApprovalDetailsEntity,PaginatedPendingEnterprisesEntity} from "../../domain/entities/profile-verification.entity.js";
import type { CustomerProfileDto } from "../dto/customer-profile.dto.js";
import type {ActiveBankRecordDto,BankRecordRequestDto} from "../dto/enterprise-bank-details.dto.js";
import type {ActiveKycDto,KycRequestDto,} from "../dto/enterprise-kyc.dto.js";
import type { EnterpriseProfileDto } from "../dto/enterprise-profile.dto.js";
import type {EnterpriseApprovalDetailsDto,PaginatedPendingEnterprisesDto,} from "../dto/profile-verification.dto.js";

export class ProfileDtoMapper {
  static toCustomerProfileDto(entity: CustomerProfileEntity): CustomerProfileDto {
    return {
      name: entity.name,
      email: entity.email,
      phone: entity.phone,
      phoneVerified: entity.phoneVerified,
      createdAt: entity.createdAt,
      profilePictureKey: entity.profilePictureKey,
    };
  }

  static toEnterpriseProfileDto(entity: EnterpriseProfileEntity): EnterpriseProfileDto {
    return {
      id: entity.id,
      name: entity.name,
      email: entity.email,
      phone: entity.phone,
      phoneVerified: entity.phoneVerified,
      profilePictureKey: entity.profilePictureKey,
      enterpriseId: entity.enterpriseId,
      enterpriseName: entity.enterpriseName,
      description: entity.description,
      status: entity.status,
      category: entity.category,
      subcategories: entity.subcategories,
      kycStatus: entity.kycStatus,
      bankRecordStatus: entity.bankRecordStatus,
    };
  }

  static toActiveBankRecordDto(entity: ActiveBankRecordEntity): ActiveBankRecordDto {
    return {
      id: entity.id,
      accountHolderName: entity.accountHolderName,
      bankAccountNumber: entity.bankAccountNumber,
      ifscCode: entity.ifscCode,
      accountType: entity.accountType,
      upiId: entity.upiId,
      verifiedAt: entity.verifiedAt,
    };
  }

  static toBankRecordRequestDto(entity: BankRecordRequestEntity): BankRecordRequestDto {
    return {
      id: entity.id,
      accountHolderName: entity.accountHolderName,
      bankAccountNumber: entity.bankAccountNumber,
      ifscCode: entity.ifscCode,
      accountType: entity.accountType,
      upiId: entity.upiId,
      verifiedAt: entity.verifiedAt,
      status: entity.status,
      rejectionReason: entity.rejectionReason,
    };
  }

  static toActiveKycDto(entity: ActiveKycEntity): ActiveKycDto {
    return {
      id: entity.id,
      businessType: entity.businessType,
      fullLegalName: entity.fullLegalName,
      documentType: entity.documentType,
      documentStorageKey: entity.documentStorageKey,
      documentUrl: entity.documentUrl,
      verifiedAt: entity.verifiedAt,
    };
  }

  static toKycRequestDto(entity: KycRequestEntity): KycRequestDto {
    return {
      id: entity.id,
      businessType: entity.businessType,
      fullLegalName: entity.fullLegalName,
      documentType: entity.documentType,
      documentStorageKey: entity.documentStorageKey,
      documentUrl: entity.documentUrl,
      verifiedAt: entity.verifiedAt,
      status: entity.status,
      rejectionReason: entity.rejectionReason,
    };
  }

  static toPaginatedPendingEnterprisesDto(entity: PaginatedPendingEnterprisesEntity): PaginatedPendingEnterprisesDto {
    return {
      items: entity.items.map((item) => ({
        id: item.id,
        enterpriseName: item.enterpriseName,
        contactPerson: item.contactPerson,
        email: item.email,
        phone: item.phone,
        categoryName: item.categoryName,
        createdAt: item.createdAt,
      })),
      page: entity.page,
      limit: entity.limit,
      totalPages: entity.totalPages,
      total: entity.total,
    };
  }

  static toEnterpriseApprovalDetailsDto(entity: EnterpriseApprovalDetailsEntity): EnterpriseApprovalDetailsDto {
    return {
      companyInfo: entity.companyInfo,
      kyc: entity.kyc,
      bankAccount: entity.bankAccount,
    };
  }
}
