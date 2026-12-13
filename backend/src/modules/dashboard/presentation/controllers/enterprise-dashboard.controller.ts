import type { NextFunction, Request, Response } from "express";
import { IUseCase } from "../../../../shared/application/base.usecase";
import { sendResponse } from "../../../../shared/presentation/api-response";
import { EnterpriseDashboardQueryDto, EnterpriseDashboardResponseDto } from "../../application/dto/enterprise-dashboard.dto";

export class EnterpriseDashboardController {
    constructor(
        private readonly getEnterpriseDashboardUseCase: IUseCase<EnterpriseDashboardQueryDto, EnterpriseDashboardResponseDto>
    ) {}

    getDashboard = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userId = req.auth?.userId as string;
            const { year } = req.query as { year?: string };

            const result = await this.getEnterpriseDashboardUseCase.execute({
                userId,
                year: year ? Number(year) : undefined,
            });

            sendResponse(res, "Enterprise dashboard retrieved successfully", result);
        } catch (error) {
            next(error);
        }
    };
}
