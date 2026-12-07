import { IUseCase } from "../../../../shared/application/base.usecase";
import { NotFoundError } from "../../../../shared/errors/app-error";
import { IPdfService } from "../../../../shared/interfaces/IPdfService";
import { IEnterprisePaymentRepository } from "../../domain/repositories/enterprise-payment.repository";
import { renderEnterpriseFinancialReportPdf } from "../../infrastructure/pdf/enterprise-financial-report.template";
import { EnterpriseExportPdfFileDto, EnterpriseExportPdfInputDto } from "../dto/enterprise-export-pdf.dto";

export class ExportEnterpriseFinancialPdfUseCase implements IUseCase<EnterpriseExportPdfInputDto, EnterpriseExportPdfFileDto> {
    constructor(
        private readonly enterprisePaymentRepository: IEnterprisePaymentRepository,
        private readonly pdfService: IPdfService
    ) {}

    execute = async (input: EnterpriseExportPdfInputDto): Promise<EnterpriseExportPdfFileDto> => {
        const enterpriseId = await this.enterprisePaymentRepository.findEnterpriseIdByUserId(input.userId);
        if (!enterpriseId) {
            throw new NotFoundError("Enterprise not found");
        }

        const items = await this.enterprisePaymentRepository.findFinancialOverviewForExport(enterpriseId, input.query);
        const generatedAt = new Date();

        let totalDealRevenue = 0;
        let receivedFromAdmin = 0;
        let pendingPayouts = 0;
        let eligibleForPayout = 0;

        for (const item of items) {
            totalDealRevenue += item.receivable;
            if (item.payoutStatus === "PAID") {
                receivedFromAdmin += item.receivable;
            } else {
                pendingPayouts += item.receivable;
                if (item.isPayoutEligible) {
                    eligibleForPayout += item.receivable;
                }
            }
        }

        const buffer = await this.pdfService.generateBuffer((doc) => {
            renderEnterpriseFinancialReportPdf(
                doc,
                items,
                { totalDealRevenue, receivedFromAdmin, pendingPayouts, eligibleForPayout },
                input.query,
                generatedAt
            );
        });

        return {
            filename: "financial-overview.pdf",
            buffer,
        };
    };
}
