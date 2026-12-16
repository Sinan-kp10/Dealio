import type { NextFunction, Request, Response } from "express";
import { IUseCase } from "../../../../shared/application/base.usecase";
import { sendResponse } from "../../../../shared/presentation/api-response";
import {
    AdminPaymentExportFileDto,
    AdminPaymentExportQueryDto,
    AdminPaymentListQueryDto,
    AdminPaymentListResponseDto,
} from "../../application/dto/admin-payment.dto";
import { AdminPaymentDetailsResponseDto } from "../../application/dto/admin-payment-details.dto";
import { RecordPayoutDto } from "../../application/dto/record-payout.dto";

export class AdminPaymentController {
    constructor(
        private readonly getAdminPaymentsUseCase: IUseCase<AdminPaymentListQueryDto, AdminPaymentListResponseDto>,
        private readonly exportAdminPaymentsPdfUseCase: IUseCase<AdminPaymentExportQueryDto, AdminPaymentExportFileDto>,
        private readonly exportAdminPaymentsExcelUseCase: IUseCase<AdminPaymentExportQueryDto, AdminPaymentExportFileDto>,
        private readonly getAdminPaymentDetailsUseCase: IUseCase<string, AdminPaymentDetailsResponseDto>,
        private readonly recordPayoutUseCase: IUseCase<RecordPayoutDto, void>
    ) {}

    getAdminPayments = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { page, limit, search, status, fromDate, toDate } = req.query as Partial<AdminPaymentListQueryDto>;

            const payments = await this.getAdminPaymentsUseCase.execute({
                page: page ? Number(page) : 1,
                limit: limit ? Number(limit) : 10,
                search,
                status: status === "PENDING" || status === "PAID" ? status : undefined,
                fromDate,
                toDate,
            });

            sendResponse(res, "Admin payments retrieved successfully", payments);
        } catch (error) {
            next(error);
        }
    };

    getAdminPaymentDetails = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { paymentId } = req.params as { paymentId: string };
            const payment = await this.getAdminPaymentDetailsUseCase.execute(paymentId);

            sendResponse(res, "Admin payment details retrieved successfully", payment);
        } catch (error) {
            next(error);
        }
    };

    recordPayout = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { paymentId } = req.params as { paymentId: string };
            const { transferMethod, payoutReference, paidAt } = req.body as {
                transferMethod: RecordPayoutDto["transferMethod"];
                payoutReference: string;
                paidAt: Date;
            };

            await this.recordPayoutUseCase.execute({
                paymentId,
                transferMethod,
                payoutReference,
                paidAt,
                file: req.file
                    ? {
                          buffer: req.file.buffer,
                          mimetype: req.file.mimetype,
                      }
                    : undefined,
            });

            sendResponse(res, "Payout recorded successfully", null);
        } catch (error) {
            next(error);
        }
    };

    exportAdminPaymentsPdf = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { search, status, fromDate, toDate } = req.query as AdminPaymentExportQueryDto;

            const { filename, buffer } = await this.exportAdminPaymentsPdfUseCase.execute({
                search,
                status: status === "PENDING" || status === "PAID" ? status : undefined,
                fromDate,
                toDate,
            });

            res.setHeader("Content-Type", "application/pdf");
            res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
            res.setHeader("Content-Length", buffer.length);
            res.status(200).send(buffer);
        } catch (error) {
            next(error);
        }
    };

    exportAdminPaymentsExcel = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const { search, status, fromDate, toDate } = req.query as AdminPaymentExportQueryDto;

            const { filename, buffer } = await this.exportAdminPaymentsExcelUseCase.execute({
                search,
                status: status === "PENDING" || status === "PAID" ? status : undefined,
                fromDate,
                toDate,
            });

            res.setHeader(
                "Content-Type",
                "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
            );
            res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
            res.setHeader("Content-Length", buffer.length);
            res.status(200).send(buffer);
        } catch (error) {
            next(error);
        }
    };
}
