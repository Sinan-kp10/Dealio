import type { NextFunction, Request, Response } from "express";
import { IUseCase } from "../../../../shared/application/base.usecase";
import { sendResponse } from "../../../../shared/presentation/api-response";
import { AdminDashboardQueryDto, AdminDashboardResponseDto } from "../../application/dto/admin-dashboard.dto";

export class AdminDashboardController {
    constructor(
        private readonly getAdminDashboardUseCase: IUseCase<AdminDashboardQueryDto, AdminDashboardResponseDto>
    ) {}

    getDashboard = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { year } = req.query as { year?: string };

            const result = await this.getAdminDashboardUseCase.execute({
                year: year ? Number(year) : undefined,
            });

            sendResponse(res, "Admin dashboard retrieved successfully", result, 200);
        } catch (error) {
            next(error);
        }
    };
}
