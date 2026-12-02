import type { NextFunction, Request, Response } from "express";
import { IUseCase } from "../../../../shared/application/base.usecase";
import { sendResponse } from "../../../../shared/presentation/api-response";
import {AdminPaymentListQueryDto,AdminPaymentListResponseDto,AdminPayoutFilterStatus} from "../../application/dto/admin-payment.dto";

export class AdminPaymentController {
    constructor(
        private readonly getAdminPaymentsUseCase: IUseCase<AdminPaymentListQueryDto,AdminPaymentListResponseDto>
    ) {}

    getAdminPayments = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { page, limit, search, status, fromDate, toDate } = req.query as {
                page?: string;
                limit?: string;
                search?: string;
                status?: string;
                fromDate?: string;
                toDate?: string;
            };

            const payments = await this.getAdminPaymentsUseCase.execute({
                page: page ? Number(page) : 1,
                limit: limit ? Number(limit) : 10,
                search,
                status: status && status !== "ALL" ? (status as AdminPayoutFilterStatus) : undefined,
                fromDate,
                toDate,
            });

            sendResponse(res, "Admin payments retrieved successfully", payments);
        } catch (error) {
            next(error);
        }
    };
}
