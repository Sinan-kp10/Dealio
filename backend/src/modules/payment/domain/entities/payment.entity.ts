export type PaymentHistoryStatus = "PAID" | "FAILED";

export interface CheckoutSummaryEntity {
  quotationId: string;
  customerId: string;
  proposalId: string;
  enterpriseId: string;
  enterpriseName: string;
  itemName: string;
  quantity: number;
  unitPrice: number;
  totalAmount: number;
}

export interface PaymentBasicEntity {
  id: string;
  transactionCode: string;
  amount: number;
  status: string;
  quotationId: string;
  proposalId: string;
  customerId: string;
  enterpriseId: string;
}

export interface CreatePaymentRecordData {
  transactionCode: string;
  quotationId: string;
  proposalId: string;
  customerId: string;
  enterpriseId: string;
  amount: number;
  razorpayReferenceId: string;
}

export interface MarkPaymentPaidData {
  paymentId: string;
  quotationId: string;
  proposalId: string;
  enterpriseId: string;
  amount: number;
  commissionRate: number;
  platformRevenue: number;
  enterprisePayable: number;
  razorpayPaymentId: string;
  razorpaySignature: string;
}

export interface VerifyPaymentEntity {
  paymentId: string;
  transactionCode: string;
  quotationCode: string;
  proposalCode: string;
  status: string;
  amount: number;
  paidAt: string;
}

export interface FailPaymentEntity {
  paymentId: string;
  transactionCode: string;
  quotationId: string;
  quotationCode: string;
  proposalCode: string;
  status: string;
  amount: number;
}

export interface CustomerPaymentHistoryQueryData {
  customerId: string;
  page: number;
  limit: number;
  search?: string;
  status?: PaymentHistoryStatus;
}

export interface CustomerPaymentHistoryEntity {
  items: {
    paymentId: string;
    transactionCode: string;
    quotationId: string;
    quotationCode: string;
    proposalId: string;
    proposalCode: string;
    enterpriseName: string;
    amount: number;
    proposalTotalAmount: number;
    status: PaymentHistoryStatus;
    paidAt: string | null;
    createdAt: string;
  }[];
  summary: {
    totalPayments: number;
    completedPayments: number;
    failedPayments: number;
    totalSpent: number;
  };
  pagination: {
    total: number;
    page: number;
    limit: number;
    totalPages: number;
  };
}

export interface PaymentReceiptEntity {
  paymentId: string;
  customerId: string;
  transactionCode: string;
  status: string;
  amount: number;
  razorpayPaymentId: string | null;
  paidAt: string;
  quotationCode: string;
  proposalCode: string;
  itemName: string;
  quantity: number;
  unitPrice: number;
  proposalTotalAmount: number;
  enterpriseName: string;
  enterpriseEmail: string | null;
  customerName: string;
  customerEmail: string;
}

export interface PaymentNotificationContextEntity {
  customerName: string;
  enterpriseName: string;
  enterpriseUserId: string | null;
  adminUserId?: string;
}
