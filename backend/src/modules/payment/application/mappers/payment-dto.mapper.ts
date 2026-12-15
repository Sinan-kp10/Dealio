import type {
  AdminPaymentDetailsEntity,
  AdminPaymentListEntity,
} from "../../domain/entities/admin-payment.entity";
import type { EnterpriseFinancialOverviewEntity } from "../../domain/entities/enterprise-payment.entity";
import type {
  CheckoutSummaryEntity,
  CustomerPaymentHistoryEntity,
  FailPaymentEntity,
  PaymentReceiptEntity,
  VerifyPaymentEntity,
} from "../../domain/entities/payment.entity";
import type { AdminPaymentDetailsResponseDto } from "../dto/admin-payment-details.dto";
import type { AdminPaymentListResponseDto } from "../dto/admin-payment.dto";
import type { CheckoutSummaryDto } from "../dto/checkout.dto";
import type { EnterpriseFinancialOverviewResponseDto } from "../dto/enterprise-financial-overview.dto";
import type { CustomerPaymentHistoryResponseDto } from "../dto/payment-history.dto";
import type { PaymentReceiptDataDto } from "../dto/payment-receipt.dto";
import type { FailPaymentResponseDto, VerifyPaymentResponseDto } from "../dto/payment.dto";

export class PaymentDtoMapper {
  static toAdminPaymentListDto(entity: AdminPaymentListEntity): AdminPaymentListResponseDto {
    return {
      items: entity.items.map((item) => ({
        payoutId: item.payoutId,
        paymentId: item.paymentId,
        transactionCode: item.transactionCode,
        customerName: item.customerName,
        customerEmail: item.customerEmail,
        proposalCode: item.proposalCode,
        quotationCode: item.quotationCode,
        amount: item.amount,
        enterprisePayable: item.enterprisePayable,
        platformRevenue: item.platformRevenue,
        commissionRate: item.commissionRate,
        payoutStatus: item.payoutStatus,
        isPayoutEligible: item.isPayoutEligible,
        createdAt: item.createdAt,
      })),
      summary: {
        totalCollected: entity.summary.totalCollected,
        paidToEnterprises: entity.summary.paidToEnterprises,
        pendingPayouts: entity.summary.pendingPayouts,
        platformRevenue: entity.summary.platformRevenue,
      },
      pagination: {
        total: entity.pagination.total,
        page: entity.pagination.page,
        limit: entity.pagination.limit,
        totalPages: entity.pagination.totalPages,
      },
    };
  }

  static toAdminPaymentDetailsDto(entity: AdminPaymentDetailsEntity): AdminPaymentDetailsResponseDto {
    return {
      paymentId: entity.paymentId,
      transactionCode: entity.transactionCode,
      paidAt: entity.paidAt,
      quotationCode: entity.quotationCode,
      proposalCode: entity.proposalCode,
      proposalStatus: entity.proposalStatus,
      customerId: entity.customerId,
      enterpriseId: entity.enterpriseId,
      enterpriseUserId: entity.enterpriseUserId,
      financials: { ...entity.financials },
      enterpriseBank: { ...entity.enterpriseBank },
      payout: { ...entity.payout },
    };
  }

  static toEnterpriseFinancialOverviewDto(entity: EnterpriseFinancialOverviewEntity): EnterpriseFinancialOverviewResponseDto {
    return {
      items: entity.items.map((item) => ({
        payoutId: item.payoutId,
        paymentId: item.paymentId,
        customerName: item.customerName,
        proposalCode: item.proposalCode,
        quotationCode: item.quotationCode,
        dealAmount: item.dealAmount,
        receivable: item.receivable,
        payoutStatus: item.payoutStatus,
        isPayoutEligible: item.isPayoutEligible,
        payoutDate: item.payoutDate,
      })),
      summary: {
        totalDealRevenue: entity.summary.totalDealRevenue,
        receivedFromAdmin: entity.summary.receivedFromAdmin,
        pendingPayouts: entity.summary.pendingPayouts,
        eligibleForPayout: entity.summary.eligibleForPayout,
      },
      pagination: {
        total: entity.pagination.total,
        page: entity.pagination.page,
        limit: entity.pagination.limit,
        totalPages: entity.pagination.totalPages,
      },
    };
  }

  static toCheckoutSummaryDto(entity: CheckoutSummaryEntity): CheckoutSummaryDto {
    return {
      quotationId: entity.quotationId,
      customerId: entity.customerId,
      proposalId: entity.proposalId,
      enterpriseId: entity.enterpriseId,
      enterpriseName: entity.enterpriseName,
      itemName: entity.itemName,
      quantity: entity.quantity,
      unitPrice: entity.unitPrice,
      totalAmount: entity.totalAmount,
    };
  }

  static toVerifyPaymentDto(entity: VerifyPaymentEntity): VerifyPaymentResponseDto {
    return {
      paymentId: entity.paymentId,
      transactionCode: entity.transactionCode,
      quotationCode: entity.quotationCode,
      proposalCode: entity.proposalCode,
      status: entity.status,
      amount: entity.amount,
      paidAt: entity.paidAt,
    };
  }

  static toFailPaymentDto(entity: FailPaymentEntity): FailPaymentResponseDto {
    return {
      paymentId: entity.paymentId,
      transactionCode: entity.transactionCode,
      quotationId: entity.quotationId,
      quotationCode: entity.quotationCode,
      proposalCode: entity.proposalCode,
      status: entity.status,
      amount: entity.amount,
    };
  }

  static toCustomerPaymentHistoryDto(entity: CustomerPaymentHistoryEntity): CustomerPaymentHistoryResponseDto {
    return {
      items: entity.items.map((item) => ({
        paymentId: item.paymentId,
        transactionCode: item.transactionCode,
        quotationId: item.quotationId,
        quotationCode: item.quotationCode,
        proposalId: item.proposalId,
        proposalCode: item.proposalCode,
        enterpriseName: item.enterpriseName,
        amount: item.amount,
        proposalTotalAmount: item.proposalTotalAmount,
        status: item.status,
        paidAt: item.paidAt,
        createdAt: item.createdAt,
      })),
      summary: {
        totalPayments: entity.summary.totalPayments,
        completedPayments: entity.summary.completedPayments,
        failedPayments: entity.summary.failedPayments,
        totalSpent: entity.summary.totalSpent,
      },
      pagination: {
        total: entity.pagination.total,
        page: entity.pagination.page,
        limit: entity.pagination.limit,
        totalPages: entity.pagination.totalPages,
      },
    };
  }

  static toPaymentReceiptDto(entity: PaymentReceiptEntity): PaymentReceiptDataDto {
    return {
      paymentId: entity.paymentId,
      customerId: entity.customerId,
      transactionCode: entity.transactionCode,
      status: entity.status,
      amount: entity.amount,
      razorpayPaymentId: entity.razorpayPaymentId,
      paidAt: entity.paidAt,
      quotationCode: entity.quotationCode,
      proposalCode: entity.proposalCode,
      itemName: entity.itemName,
      quantity: entity.quantity,
      unitPrice: entity.unitPrice,
      proposalTotalAmount: entity.proposalTotalAmount,
      enterpriseName: entity.enterpriseName,
      enterpriseEmail: entity.enterpriseEmail,
      customerName: entity.customerName,
      customerEmail: entity.customerEmail,
    };
  }
}
