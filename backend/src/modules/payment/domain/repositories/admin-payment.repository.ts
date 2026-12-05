import {
    AdminPaymentExportQueryDto,
    AdminPaymentListItemDto,
    AdminPaymentListQueryDto,
    AdminPaymentListResponseDto,
} from "../../application/dto/admin-payment.dto";
import { AdminPaymentDetailsResponseDto } from "../../application/dto/admin-payment-details.dto";
import { RecordPayoutRepositoryDto } from "../../application/dto/record-payout.dto";

export interface IAdminPaymentRepository {
    findAdminPayments(query: AdminPaymentListQueryDto): Promise<AdminPaymentListResponseDto>;
    findAdminPaymentsForExport(query: AdminPaymentExportQueryDto): Promise<AdminPaymentListItemDto[]>;
    findAdminPaymentDetailsById(paymentId: string): Promise<AdminPaymentDetailsResponseDto | null>;
    recordPayout(data: RecordPayoutRepositoryDto): Promise<void>;
}
