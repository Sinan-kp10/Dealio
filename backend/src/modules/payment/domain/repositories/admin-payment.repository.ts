import {
    AdminPaymentExportQueryDto,
    AdminPaymentListItemDto,
    AdminPaymentListQueryDto,
    AdminPaymentListResponseDto,
} from "../../application/dto/admin-payment.dto";
import { AdminPaymentDetailsResponseDto } from "../../application/dto/admin-payment-details.dto";

export interface IAdminPaymentRepository {
    findAdminPayments(query: AdminPaymentListQueryDto): Promise<AdminPaymentListResponseDto>;
    findAdminPaymentsForExport(query: AdminPaymentExportQueryDto): Promise<AdminPaymentListItemDto[]>;
    findAdminPaymentDetailsById(paymentId: string): Promise<AdminPaymentDetailsResponseDto | null>;
}
