import {AdminPaymentListQueryDto,AdminPaymentListResponseDto,} from "../../application/dto/admin-payment.dto";

export interface IAdminPaymentRepository {
    findAdminPayments(query: AdminPaymentListQueryDto): Promise<AdminPaymentListResponseDto>;
}
