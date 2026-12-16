import type {
  AdminPaymentDetailsEntity,
  AdminPaymentExportQueryData,
  AdminPaymentListEntity,
  AdminPaymentListItemEntity,
  AdminPaymentListQueryData,
  RecordPayoutData,
} from "../entities/admin-payment.entity";

export interface IAdminPaymentRepository {
  findAdminPayments(query: AdminPaymentListQueryData): Promise<AdminPaymentListEntity>;
  findAdminPaymentsForExport(query: AdminPaymentExportQueryData): Promise<AdminPaymentListItemEntity[]>;
  findAdminPaymentDetailsById(paymentId: string): Promise<AdminPaymentDetailsEntity | null>;
  recordPayout(data: RecordPayoutData): Promise<void>;
}
