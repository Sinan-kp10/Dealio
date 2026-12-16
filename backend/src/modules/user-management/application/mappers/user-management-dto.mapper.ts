import type {
  CustomerDetailsEntity,
  EnterpriseDetailsEntity,
  PaginatedCustomerEntity,
  PaginatedEnterprisesEntity,
} from "../../domain/entities/user-management.entity";
import type { CustomerDetailsResponseDto } from "../dto/customer-details.dto";
import type { PaginatedCustomerDto } from "../dto/customer-list-item.dto";
import type { EnterpriseDetailsResponseDto } from "../dto/enterprise-details.dto";
import type { PaginatedEnterprisesDto } from "../dto/enterprise-list-item.dto";

export class UserManagementDtoMapper {
  static toPaginatedCustomerDto(entity: PaginatedCustomerEntity): PaginatedCustomerDto {
    return {
      items: entity.items.map((item) => ({
        id: item.id,
        name: item.name,
        email: item.email,
        phone: item.phone,
        role: item.role,
        status: item.status,
        createdAt: item.createdAt,
        suspendedAt: item.suspendedAt,
        suspensionReason: item.suspensionReason,
      })),
      page: entity.page,
      limit: entity.limit,
      totalPages: entity.totalPages,
    };
  }

  static toPaginatedEnterprisesDto(entity: PaginatedEnterprisesEntity): PaginatedEnterprisesDto {
    return {
      items: entity.items.map((item) => ({
        id: item.id,
        enterpriseId: item.enterpriseId,
        enterpriseName: item.enterpriseName,
        email: item.email,
        phone: item.phone,
        category: item.category,
        status: item.status,
        createdAt: item.createdAt,
        suspendedAt: item.suspendedAt,
        suspensionReason: item.suspensionReason,
      })),
      page: entity.page,
      limit: entity.limit,
      totalPages: entity.totalPages,
    };
  }

  static toCustomerDetailsDto(entity: CustomerDetailsEntity): CustomerDetailsResponseDto {
    return {
      id: entity.id,
      name: entity.name,
      email: entity.email,
      avatarUrl: entity.avatarUrl,
      phone: entity.phone,
      isPhoneVerified: entity.isPhoneVerified,
      status: entity.status,
      suspensionReason: entity.suspensionReason,
      createdAt: entity.createdAt,
      stats: {
        totalQuotationsRequested: entity.stats.totalQuotationsRequested,
        totalQuotationsCompleted: entity.stats.totalQuotationsCompleted,
        totalPaidAmount: entity.stats.totalPaidAmount,
      },
      recentQuotations: entity.recentQuotations.map((q) => ({
        id: q.id,
        quotationCode: q.quotationCode,
        status: q.status,
        createdAt: q.createdAt,
      })),
      recentPayments: entity.recentPayments.map((p) => ({
        id: p.id,
        transactionCode: p.transactionCode,
        amount: p.amount,
        status: p.status,
        createdAt: p.createdAt,
      })),
    };
  }

  static toEnterpriseDetailsDto(entity: EnterpriseDetailsEntity): EnterpriseDetailsResponseDto {
    return {
      id: entity.id,
      accountId: entity.accountId,
      name: entity.name,
      email: entity.email,
      avatarUrl: entity.avatarUrl,
      status: entity.status,
      suspensionReason: entity.suspensionReason,
      contactPerson: entity.contactPerson,
      phone: entity.phone,
      category: entity.category,
      subcategories: entity.subcategories,
      description: entity.description,
      createdAt: entity.createdAt,
      stats: {
        totalProposalsCreated: entity.stats.totalProposalsCreated,
        totalProposalsAccepted: entity.stats.totalProposalsAccepted,
        completedDealValue: entity.stats.completedDealValue,
      },
      kyc: {
        businessType: entity.kyc.businessType,
        legalEntityName: entity.kyc.legalEntityName,
        documentType: entity.kyc.documentType,
        documentUrl: entity.kyc.documentUrl,
        updatedAt: entity.kyc.updatedAt,
      },
      bank: {
        accountHolderName: entity.bank.accountHolderName,
        accountNumber: entity.bank.accountNumber,
        ifscCode: entity.bank.ifscCode,
        accountType: entity.bank.accountType,
        upiId: entity.bank.upiId,
      },
    };
  }
}
