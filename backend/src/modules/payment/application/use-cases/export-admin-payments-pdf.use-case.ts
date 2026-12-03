import { IUseCase } from "../../../../shared/application/base.usecase";
import { IPdfService } from "../../../../shared/interfaces/IPdfService";
import { IAdminPaymentRepository } from "../../domain/repositories/admin-payment.repository";
import { renderAdminPaymentsReportPdf } from "../../infrastructure/pdf/admin-payments-report.template";
import {AdminPaymentExportFileDto,AdminPaymentExportQueryDto,} from "../dto/admin-payment.dto";

export class ExportAdminPaymentsPdfUseCase implements IUseCase<AdminPaymentExportQueryDto, AdminPaymentExportFileDto>{
    constructor(
        private readonly adminPaymentRepository: IAdminPaymentRepository,
        private readonly pdfService: IPdfService
    ) {}

    execute = async (input: AdminPaymentExportQueryDto): Promise<AdminPaymentExportFileDto> => {
        const items = await this.adminPaymentRepository.findAdminPaymentsForExport(input);
        const generatedAt = new Date();

        let totalCollected = 0;
        let paidToEnterprises = 0;
        let pendingPayouts = 0;
        let platformRevenue = 0;

        for (const item of items) {
            totalCollected += item.amount;
            platformRevenue += item.platformRevenue;
            if (item.payoutStatus === "PAID") {
                paidToEnterprises += item.enterprisePayable;
            } else if (item.payoutStatus === "PENDING") {
                pendingPayouts += item.enterprisePayable;
            }
        }

        const summary = {
            totalCollected,
            paidToEnterprises,
            pendingPayouts,
            platformRevenue,
        };

        const buffer = await this.pdfService.generateBuffer((doc) =>
            renderAdminPaymentsReportPdf(doc, items, summary, input, generatedAt)
        );

        const dateStamp = generatedAt.toISOString().slice(0, 10);

        return {
            filename: `Dealio-Admin-Payments-Report-${dateStamp}.pdf`,
            buffer,
        };
    };
}
