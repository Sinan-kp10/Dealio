import type { NextFunction, Request, Response } from "express";
import { IUseCase } from "../../../../shared/application/base.usecase";
import { sendResponse } from "../../../../shared/presentation/api-response";
import { EnterpriseExportPdfFileDto, EnterpriseExportPdfInputDto, EnterpriseExportPdfQueryDto } from "../../application/dto/enterprise-export-pdf.dto";
import { EnterpriseFinancialOverviewQueryDto, EnterpriseFinancialOverviewResponseDto, GetEnterpriseFinancialOverviewInputDto } from "../../application/dto/enterprise-financial-overview.dto";

export class EnterprisePaymentController {
    constructor(
        private readonly getEnterpriseFinancialOverviewUseCase: IUseCase<GetEnterpriseFinancialOverviewInputDto, EnterpriseFinancialOverviewResponseDto>,
        private readonly exportEnterpriseFinancialPdfUseCase: IUseCase<EnterpriseExportPdfInputDto, EnterpriseExportPdfFileDto>
    ) {}

    getFinancialOverview = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userId = req.auth?.userId as string;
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

    exportFinancialOverviewPdf = async (req: Request, res: Response, next: NextFunction): Promise<void> => {
        try {
            const userId = req.auth?.userId as string;
            const { search, status } = req.query as Partial<EnterpriseExportPdfQueryDto>;

            const { filename, buffer } = await this.exportEnterpriseFinancialPdfUseCase.execute({
                userId,
                query: { search, status },
            });

            res.setHeader("Content-Type", "application/pdf");
            res.setHeader("Content-Disposition", `attachment; filename="${filename}"`);
            res.status(200).send(buffer);
        } catch (error) {
            next(error);
        }
    };
}
