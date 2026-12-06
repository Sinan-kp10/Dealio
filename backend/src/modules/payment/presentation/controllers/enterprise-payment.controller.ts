import type { NextFunction, Request, Response } from "express";
import { IUseCase } from "../../../../shared/application/base.usecase";
import { sendResponse } from "../../../../shared/presentation/api-response";
import { EnterpriseFinancialOverviewQueryDto, EnterpriseFinancialOverviewResponseDto, GetEnterpriseFinancialOverviewInputDto } from "../../application/dto/enterprise-financial-overview.dto";

export class EnterprisePaymentController {
    constructor(
        private readonly getEnterpriseFinancialOverviewUseCase: IUseCase<GetEnterpriseFinancialOverviewInputDto,EnterpriseFinancialOverviewResponseDto>
    ) {}

    getFinancialOverview = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userId = req.auth?.userId!;
            const { page, limit, search, status } = req.query as Partial<EnterpriseFinancialOverviewQueryDto>;

            const result = await this.getEnterpriseFinancialOverviewUseCase.execute({
                userId,
                query: {
                    page: Number(page),
                    limit: Number(limit),
                    search,
                    status,
                },
            });

            sendResponse(res, "Financial overview retrieved successfully", result);
        } catch (error) {
            next(error);
        }
    };
}
