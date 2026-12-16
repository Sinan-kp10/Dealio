import type {PaginatedCustomerReceivedProposalsEntity,ReceivedProposalDetailsEntity} from "../../domain/entities/customer/customer-proposal.entity";
import type {
  PaginatedQuotationEntity,
  QuotationRequestDetailsEntity,
  QuotationRequestListItemEntity,
} from "../../domain/entities/customer/customer-quotation-request.entity";
import type {
  EnterpriseAcceptedProposalDetailsEntity,
  EnterpriseAcceptedProposalQuotationDetailsEntity,
  PaginatedEnterpriseAcceptedProposalsEntity,
} from "../../domain/entities/enterprise/enterprise-accepted-proposal.entity";
import type {AvailableQuotationDetailsEntity,PaginatedAvailableQuotationsEntity} from "../../domain/entities/enterprise/enterprise-quotation.entity";
import type { PaginatedCustomerReceivedProposalsDto } from "../dto/customer/customer-received-proposal.dto";
import type { ReceivedProposalDetailsDto } from "../dto/customer/received-proposal-details.dto";
import type { QuotationRequestDetailsDto } from "../dto/customer/quoatation-deatails.dto";
import type {PaginatedQuotationDto,QuotationRequestListItemDto,} from "../dto/customer/quotation-request-list.dto";
import type { EnterpriseAcceptedProposalDetailsDto } from "../dto/enterprise/enterprise-accepted-proposal-details.dto";
import type { PaginatedEnterpriseAcceptedProposalsDto } from "../dto/enterprise/enterprise-accepted-proposal-list.dto";
import type { EnterpriseAcceptedProposalQuotationDetailsDto } from "../dto/enterprise/enterprise-accepted-proposal-quotation-details.dto";
import type { AvailableQuotationDetailsDto } from "../dto/enterprise/enterprise-available-quotation-details.dto";
import type { PaginatedAvailableQuotationsDto } from "../dto/enterprise/enterprise-available-quotation-list.dto";

export class QuotationDtoMapper {
  static toQuotationRequestListItemDto(entity: QuotationRequestListItemEntity): QuotationRequestListItemDto {
    return {
      id: entity.id,
      productName: entity.productName,
      category: { id: entity.category.id, name: entity.category.name },
      subCategory: { id: entity.subCategory.id, name: entity.subCategory.name },
      quantity: entity.quantity,
      description: entity.description,
      status: entity.status,
      createdAt: entity.createdAt,
      acceptedEnterpriseId: entity.acceptedEnterpriseId,
    };
  }

  static toPaginatedQuotationDto(entity: PaginatedQuotationEntity): PaginatedQuotationDto {
    return {
      items: entity.items.map(QuotationDtoMapper.toQuotationRequestListItemDto),
      page: entity.page,
      limit: entity.limit,
      totalPages: entity.totalPages,
      total: entity.total,
    };
  }

  static toQuotationRequestDetailsDto(entity: QuotationRequestDetailsEntity): QuotationRequestDetailsDto {
    return {
      id: entity.id,
      productName: entity.productName,
      category: { id: entity.category.id, name: entity.category.name },
      subCategory: { id: entity.subCategory.id, name: entity.subCategory.name },
      quantity: entity.quantity,
      budget: entity.budget,
      location: entity.location,
      description: entity.description,
      status: entity.status,
      createdAt: entity.createdAt,
      acceptedAt: entity.acceptedAt,
      cancelledAt: entity.cancelledAt,
      paidAt: entity.paidAt,
      completedAt: entity.completedAt,
      acceptedProposalId: entity.acceptedProposalId,
      acceptedEnterpriseId: entity.acceptedEnterpriseId,
      acceptedEnterpriseUserId: entity.acceptedEnterpriseUserId,
      completionRequestedAt: entity.completionRequestedAt,
    };
  }

  static toPaginatedReceivedProposalsDto(entity: PaginatedCustomerReceivedProposalsEntity): PaginatedCustomerReceivedProposalsDto {
    return {
      items: entity.items.map((item) => ({
        id: item.id,
        quotationId: item.quotationId,
        enterprise: { id: item.enterprise.id, name: item.enterprise.name },
        itemName: item.itemName,
        description: item.description,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        totalAmount: item.totalAmount,
        deliveryTimeline: item.deliveryTimeline,
        status: item.status,
        createdAt: item.createdAt,
      })),
      page: entity.page,
      limit: entity.limit,
      totalPages: entity.totalPages,
      total: entity.total,
    };
  }

  static toReceivedProposalDetailsDto(entity: ReceivedProposalDetailsEntity): ReceivedProposalDetailsDto {
    return {
      id: entity.id,
      quotationId: entity.quotationId,
      quotationStatus: entity.quotationStatus,
      enterprise: { id: entity.enterprise.id, name: entity.enterprise.name },
      itemName: entity.itemName,
      description: entity.description,
      quantity: entity.quantity,
      unitPrice: entity.unitPrice,
      totalAmount: entity.totalAmount,
      deliveryTimeline: entity.deliveryTimeline,
      warrantyCoverage: entity.warrantyCoverage,
      replacementPolicy: entity.replacementPolicy,
      additionalNotes: entity.additionalNotes,
      status: entity.status,
      createdAt: entity.createdAt,
    };
  }

  static toPaginatedAvailableQuotationsDto(entity: PaginatedAvailableQuotationsEntity): PaginatedAvailableQuotationsDto {
    return {
      items: entity.items.map((item) => ({
        id: item.id,
        customerId: item.customerId,
        productName: item.productName,
        subCategory: { id: item.subCategory.id, name: item.subCategory.name },
        quantity: item.quantity,
        description: item.description,
        status: item.status,
        createdAt: item.createdAt,
      })),
      page: entity.page,
      limit: entity.limit,
      totalPages: entity.totalPages,
      total: entity.total,
    };
  }

  static toAvailableQuotationDetailsDto(entity: AvailableQuotationDetailsEntity): AvailableQuotationDetailsDto {
    return {
      id: entity.id,
      customerId: entity.customerId,
      productName: entity.productName,
      category: { id: entity.category.id, name: entity.category.name },
      subCategory: { id: entity.subCategory.id, name: entity.subCategory.name },
      quantity: entity.quantity,
      budget: entity.budget,
      location: entity.location,
      description: entity.description,
      status: entity.status,
      createdAt: entity.createdAt,
      proposal: entity.proposal
        ? {
            id: entity.proposal.id,
            itemName: entity.proposal.itemName,
            description: entity.proposal.description,
            quantity: entity.proposal.quantity,
            unitPrice: entity.proposal.unitPrice,
            totalAmount: entity.proposal.totalAmount,
            deliveryTimeline: entity.proposal.deliveryTimeline,
            warrantyCoverage: entity.proposal.warrantyCoverage,
            replacementPolicy: entity.proposal.replacementPolicy,
            additionalNotes: entity.proposal.additionalNotes,
            status: entity.proposal.status,
            createdAt: entity.proposal.createdAt,
          }
        : null,
    };
  }

  static toPaginatedAcceptedProposalsDto(entity: PaginatedEnterpriseAcceptedProposalsEntity): PaginatedEnterpriseAcceptedProposalsDto {
    return {
      items: entity.items.map((item) => ({
        id: item.id,
        quotationId: item.quotationId,
        customerId: item.customerId,
        productName: item.productName,
        status: item.status,
        quantity: item.quantity,
        unitPrice: item.unitPrice,
        totalAmount: item.totalAmount,
        deliveryTimeline: item.deliveryTimeline,
        description: item.description,
        acceptedAt: item.acceptedAt,
      })),
      page: entity.page,
      limit: entity.limit,
      totalPages: entity.totalPages,
      total: entity.total,
    };
  }

  static toAcceptedProposalDetailsDto(entity: EnterpriseAcceptedProposalDetailsEntity): EnterpriseAcceptedProposalDetailsDto {
    return {
      id: entity.id,
      quotationId: entity.quotationId,
      customerId: entity.customerId,
      productName: entity.productName,
      status: entity.status,
      quantity: entity.quantity,
      unitPrice: entity.unitPrice,
      totalAmount: entity.totalAmount,
      customerPaidAmount: entity.customerPaidAmount,
      enterprisePayoutAmount: entity.enterprisePayoutAmount,
      customer: { name: entity.customer.name },
      acceptedAt: entity.acceptedAt,
      paidAt: entity.paidAt,
      completedAt: entity.completedAt,
      completionRequestedAt: entity.completionRequestedAt,
      completionRejectedReason: entity.completionRejectedReason,
    };
  }

  static toAcceptedProposalQuotationDetailsDto(entity: EnterpriseAcceptedProposalQuotationDetailsEntity): EnterpriseAcceptedProposalQuotationDetailsDto {
    return {
      quotation: {
        id: entity.quotation.id,
        productName: entity.quotation.productName,
        category: { id: entity.quotation.category.id, name: entity.quotation.category.name },
        subCategory: {
          id: entity.quotation.subCategory.id,
          name: entity.quotation.subCategory.name,
        },
        quantity: entity.quotation.quantity,
        budget: entity.quotation.budget,
        location: entity.quotation.location,
        description: entity.quotation.description,
        status: entity.quotation.status,
        createdAt: entity.quotation.createdAt,
      },
      proposal: {
        id: entity.proposal.id,
        itemName: entity.proposal.itemName,
        description: entity.proposal.description,
        quantity: entity.proposal.quantity,
        unitPrice: entity.proposal.unitPrice,
        totalAmount: entity.proposal.totalAmount,
        deliveryTimeline: entity.proposal.deliveryTimeline,
        warrantyCoverage: entity.proposal.warrantyCoverage,
        replacementPolicy: entity.proposal.replacementPolicy,
        additionalNotes: entity.proposal.additionalNotes,
        status: entity.proposal.status,
        createdAt: entity.proposal.createdAt,
      },
    };
  }
}
