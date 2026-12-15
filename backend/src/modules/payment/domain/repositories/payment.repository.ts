import type {
  CheckoutSummaryEntity,
  CreatePaymentRecordData,
  CustomerPaymentHistoryEntity,
  CustomerPaymentHistoryQueryData,
  FailPaymentEntity,
  MarkPaymentPaidData,
  PaymentBasicEntity,
  PaymentNotificationContextEntity,
  PaymentReceiptEntity,
  VerifyPaymentEntity,
} from "../entities/payment.entity";

export interface IPaymentRepository {
  findCheckoutDetailsByQuotationId(quotationId: string): Promise<CheckoutSummaryEntity | null>;
  createPayment(data: CreatePaymentRecordData): Promise<PaymentBasicEntity>;
  findByRazorpayReferenceId(razorpayReferenceId: string): Promise<PaymentBasicEntity | null>;
  markPaymentAsPaid(data: MarkPaymentPaidData): Promise<VerifyPaymentEntity>;
  markPaymentAsFailed(paymentId: string, razorpayPaymentId?: string): Promise<FailPaymentEntity>;
  findCustomerPaymentHistory(query: CustomerPaymentHistoryQueryData): Promise<CustomerPaymentHistoryEntity>;
  findReceiptDetailsById(paymentId: string): Promise<PaymentReceiptEntity | null>;
  findPaymentNotificationContext(paymentId: string): Promise<PaymentNotificationContextEntity | null>;
}
