import { Router } from "express";
import { authMiddleware } from "../../../../app/middlewares/auth.middleware";
import { requireRole } from "../../../../app/middlewares/role.middleware";
import { validateRequest } from "../../../../app/middlewares/validate-request.middleware";
import { paymentController } from "../../infrastructure/container/payment.container";
import { createPaymentSchema } from "../validators/create-payment.schema";
import { failPaymentSchema } from "../validators/fail-payment.schema";
import { getCheckoutSchema } from "../validators/get-checkout.schema";
import { getPaymentHistorySchema } from "../validators/get-payment-history.schema";
import { getPaymentReceiptSchema } from "../validators/get-payment-receipt.schema";
import { verifyPaymentSchema } from "../validators/verify-payment.schema";

const router = Router();

router.use(authMiddleware);
router.use(requireRole("CUSTOMER"));

router.get("/", validateRequest(getPaymentHistorySchema, "query"), paymentController.getPaymentHistory);
router.get("/checkout/:quotationId",validateRequest(getCheckoutSchema, "params"),paymentController.getCheckoutSummary);
router.post("/",validateRequest(createPaymentSchema),paymentController.createPayment);
router.post("/verify",validateRequest(verifyPaymentSchema),paymentController.verifyPayment);
router.post("/fail",validateRequest(failPaymentSchema),paymentController.failPayment);
router.get("/:paymentId/receipt", validateRequest(getPaymentReceiptSchema, "params"), paymentController.downloadReceipt);

export default router;