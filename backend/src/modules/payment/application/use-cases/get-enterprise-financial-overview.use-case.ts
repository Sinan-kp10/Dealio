import { IUseCase } from "../../../../shared/application/base.usecase";
import { NotFoundError } from "../../../../shared/errors/app-error";
import { IEnterprisePaymentRepository } from "../../domain/repositories/enterprise-payment.repository";
import {EnterpriseFinancialOverviewResponseDto,GetEnterpriseFinancialOverviewInputDto,} from "../dto/enterprise-financial-overview.dto";

export class GetEnterpriseFinancialOverviewUseCase implements IUseCase<GetEnterpriseFinancialOverviewInputDto, EnterpriseFinancialOverviewResponseDto>{
    constructor(private readonly enterprisePaymentRepository: IEnterprisePaymentRepository) {}

    execute = async (input: GetEnterpriseFinancialOverviewInputDto): Promise<EnterpriseFinancialOverviewResponseDto> => {
        const enterpriseId = await this.enterprisePaymentRepository.findEnterpriseIdByUserId(input.userId);
        if (!enterpriseId) {
            throw new NotFoundError("Enterprise not found");
        }

        return this.enterprisePaymentRepository.findFinancialOverview(enterpriseId, input.query);
    };
}
