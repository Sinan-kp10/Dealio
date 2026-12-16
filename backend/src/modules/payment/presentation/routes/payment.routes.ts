import { Router } from "express";
import { BACKEND_ROUTES } from "../../../../shared/constants/route.constants";
import { authMiddleware } from "../../../../app/middlewares/auth.middleware";
import { requireRole } from "../../../../app/middlewares/role.middleware";
import { validateRequest } from "../../../../app/middlewares/validate-request.middleware";
import { paymentController } from "../../infrastructure/container/payment.container";
import { createPaymentSchema } from "../validators/create-payment.schema";
import { failPaymentSchema } from "../validators/fail-payment.schema";
import { getCheckoutSchema } from "../validators/get-checkout.schema";
import { getPaymentHistorySchema } from "../validators/get-payment-history.schema";
import { verifyPaymentSchema } from "../validators/verify-payment.schema";
import { getPaymentIdSchema } from "../validators/get-payment-id.schema";

const router = Router();

router.use(authMiddleware);
router.use(requireRole("CUSTOMER"));

router.get(BACKEND_ROUTES.PAYMENT.ROOT, validateRequest(getPaymentHistorySchema, "query"), paymentController.getPaymentHistory);
router.get(BACKEND_ROUTES.PAYMENT.CHECKOUT,validateRequest(getCheckoutSchema, "params"),paymentController.getCheckoutSummary);
router.post(BACKEND_ROUTES.PAYMENT.ROOT,validateRequest(createPaymentSchema),paymentController.createPayment);
router.post(BACKEND_ROUTES.PAYMENT.VERIFY,validateRequest(verifyPaymentSchema),paymentController.verifyPayment);
router.post(BACKEND_ROUTES.PAYMENT.FAIL,validateRequest(failPaymentSchema),paymentController.failPayment);
router.get(BACKEND_ROUTES.PAYMENT.RECEIPT, validateRequest(getPaymentIdSchema, "params"), paymentController.downloadReceipt);

export default router;