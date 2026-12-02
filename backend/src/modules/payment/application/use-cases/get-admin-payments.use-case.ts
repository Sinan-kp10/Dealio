import { IUseCase } from "../../../../shared/application/base.usecase";
import { IAdminPaymentRepository } from "../../domain/repositories/admin-payment.repository";
import {AdminPaymentListQueryDto,AdminPaymentListResponseDto} from "../dto/admin-payment.dto";

export class GetAdminPaymentsUseCase implements IUseCase<AdminPaymentListQueryDto, AdminPaymentListResponseDto>{
    constructor(private readonly adminPaymentRepository: IAdminPaymentRepository) {}

    execute = async (input: AdminPaymentListQueryDto): Promise<AdminPaymentListResponseDto> => {
        return this.adminPaymentRepository.findAdminPayments(input);
    };
}
