import { GetCheckoutSummaryUseCase } from "../../application/use-cases/get-checkout-summary.use-case";
import { PaymentController } from "../../presentation/controllers/payment.controller";
import { PrismaPaymentRepository } from "../repositories/prisma-payment.repository";

const paymentRepository = new PrismaPaymentRepository();
const getCheckoutSummaryUseCase = new GetCheckoutSummaryUseCase(paymentRepository);

export const paymentController = new PaymentController(getCheckoutSummaryUseCase);
