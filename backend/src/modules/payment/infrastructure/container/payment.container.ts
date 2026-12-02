import { PdfService } from "../../../../infrastructure/pdf/pdf.service";
import { notificationService } from "../../../notification/infrastructure/container/notification.container";
import { platformSettingsRepository } from "../../../platform-settings/infrastructure/container/platform-settings.container";
import { CreatePaymentUseCase } from "../../application/use-cases/create-payment.use-case";
import { FailPaymentUseCase } from "../../application/use-cases/fail-payment.use-case";
import { GetCheckoutSummaryUseCase } from "../../application/use-cases/get-checkout-summary.use-case";
import { GetCustomerPaymentHistoryUseCase } from "../../application/use-cases/get-customer-payment-history.use-case";
import { GetPaymentReceiptUseCase } from "../../application/use-cases/get-payment-receipt.use-case";
import { VerifyPaymentUseCase } from "../../application/use-cases/verify-payment.use-case";
import { PaymentController } from "../../presentation/controllers/payment.controller";
import { RazorpayGateway } from "../gateways/razorpay.gateway";
import { PrismaPaymentRepository } from "../repositories/prisma-payment.repository";

const paymentRepository = new PrismaPaymentRepository();
const razorpayGateway = new RazorpayGateway();
const pdfService = new PdfService();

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

export const paymentController = new PaymentController(
    getCheckoutSummaryUseCase,
    createPaymentUseCase,
    verifyPaymentUseCase,
    failPaymentUseCase,
    getCustomerPaymentHistoryUseCase,
    getPaymentReceiptUseCase
);
