import { ExcelService } from "../../../../infrastructure/excel/excel.service";
import { PdfService } from "../../../../infrastructure/pdf/pdf.service";
import { notificationService } from "../../../notification/infrastructure/container/notification.container";
import { platformSettingsRepository } from "../../../platform-settings/infrastructure/container/platform-settings.container";
import { CreatePaymentUseCase } from "../../application/use-cases/create-payment.use-case";
import { S3StorageService } from "../../../../infrastructure/storage/s3/s3-storage.service";
import { GetAdminPaymentDetailsUseCase } from "../../application/use-cases/get-admin-payment-details.use-case";
import { RecordPayoutUseCase } from "../../application/use-cases/record-payout.use-case";
import { ExportAdminPaymentsExcelUseCase } from "../../application/use-cases/export-admin-payments-excel.use-case";
import { ExportAdminPaymentsPdfUseCase } from "../../application/use-cases/export-admin-payments-pdf.use-case";
import { FailPaymentUseCase } from "../../application/use-cases/fail-payment.use-case";
import { GetAdminPaymentsUseCase } from "../../application/use-cases/get-admin-payments.use-case";
import { GetCheckoutSummaryUseCase } from "../../application/use-cases/get-checkout-summary.use-case";
import { GetCustomerPaymentHistoryUseCase } from "../../application/use-cases/get-customer-payment-history.use-case";
import { GetPaymentReceiptUseCase } from "../../application/use-cases/get-payment-receipt.use-case";
import { VerifyPaymentUseCase } from "../../application/use-cases/verify-payment.use-case";
import { AdminPaymentController } from "../../presentation/controllers/admin-payment.controller";
import { EnterprisePaymentController } from "../../presentation/controllers/enterprise-payment.controller";
import { PaymentController } from "../../presentation/controllers/payment.controller";
import { RazorpayGateway } from "../gateways/razorpay.gateway";
import { PrismaAdminPaymentRepository } from "../repositories/prisma-admin-payment.repository";
import { PrismaEnterprisePaymentRepository } from "../repositories/prisma-enterprise-payment.repository";
import { PrismaPaymentRepository } from "../repositories/prisma-payment.repository";
import { GetEnterpriseFinancialOverviewUseCase } from "../../application/use-cases/get-enterprise-financial-overview.use-case";
import { ExportEnterpriseFinancialPdfUseCase } from "../../application/use-cases/export-enterprise-financial-pdf.use-case";

const paymentRepository = new PrismaPaymentRepository();
const adminPaymentRepository = new PrismaAdminPaymentRepository();
const enterprisePaymentRepository = new PrismaEnterprisePaymentRepository();
const razorpayGateway = new RazorpayGateway();
const pdfService = new PdfService();
const excelService = new ExcelService();

const getCheckoutSummaryUseCase = new GetCheckoutSummaryUseCase(paymentRepository);
const createPaymentUseCase = new CreatePaymentUseCase(paymentRepository, razorpayGateway);
const verifyPaymentUseCase = new VerifyPaymentUseCase(
    paymentRepository,
    razorpayGateway,
    notificationService,
    platformSettingsRepository
);
const failPaymentUseCase = new FailPaymentUseCase(paymentRepository);
const getCustomerPaymentHistoryUseCase = new GetCustomerPaymentHistoryUseCase(paymentRepository);
const getPaymentReceiptUseCase = new GetPaymentReceiptUseCase(paymentRepository, pdfService);
const getAdminPaymentsUseCase = new GetAdminPaymentsUseCase(adminPaymentRepository);
const exportAdminPaymentsPdfUseCase = new ExportAdminPaymentsPdfUseCase(
    adminPaymentRepository,
    pdfService
);
const exportAdminPaymentsExcelUseCase = new ExportAdminPaymentsExcelUseCase(
    adminPaymentRepository,
    excelService
);
const storageService = new S3StorageService();
const getAdminPaymentDetailsUseCase = new GetAdminPaymentDetailsUseCase(
    adminPaymentRepository,
    storageService
);
const recordPayoutUseCase = new RecordPayoutUseCase(
    adminPaymentRepository,
    storageService,
    notificationService
);

export const paymentController = new PaymentController(
    getCheckoutSummaryUseCase,
    createPaymentUseCase,
    verifyPaymentUseCase,
    failPaymentUseCase,
    getCustomerPaymentHistoryUseCase,
    getPaymentReceiptUseCase
);

export const adminPaymentController = new AdminPaymentController(
    getAdminPaymentsUseCase,
    exportAdminPaymentsPdfUseCase,
    exportAdminPaymentsExcelUseCase,
    getAdminPaymentDetailsUseCase,
    recordPayoutUseCase
);

const getEnterpriseFinancialOverviewUseCase = new GetEnterpriseFinancialOverviewUseCase(enterprisePaymentRepository);
const exportEnterpriseFinancialPdfUseCase = new ExportEnterpriseFinancialPdfUseCase(enterprisePaymentRepository, pdfService);

export const enterprisePaymentController = new EnterprisePaymentController(getEnterpriseFinancialOverviewUseCase, exportEnterpriseFinancialPdfUseCase);
