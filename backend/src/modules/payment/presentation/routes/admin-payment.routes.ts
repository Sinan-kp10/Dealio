import { Router } from "express";
import { BACKEND_ROUTES } from "../../../../shared/constants/route.constants";
import { authMiddleware } from "../../../../app/middlewares/auth.middleware";
import { requireRole } from "../../../../app/middlewares/role.middleware";
import validateImage from "../../../../app/middlewares/validate-image.middleware";
import { validateRequest } from "../../../../app/middlewares/validate-request.middleware";
import { adminPaymentController } from "../../infrastructure/container/payment.container";
import { getAdminPaymentsSchema } from "../validators/get-admin-payments.schema";
import { getPaymentIdSchema } from "../validators/get-payment-id.schema";
import { recordPayoutSchema } from "../validators/record-payout.schema";

const router = Router();

router.use(authMiddleware);
router.use(requireRole("ADMIN"));

router.get(BACKEND_ROUTES.PAYMENT.ROOT, validateRequest(getAdminPaymentsSchema, "query"), adminPaymentController.getAdminPayments);
router.get(BACKEND_ROUTES.PAYMENT.EXPORT_PDF,validateRequest(getAdminPaymentsSchema, "query"),adminPaymentController.exportAdminPaymentsPdf);
router.get(BACKEND_ROUTES.PAYMENT.EXPORT_EXCEL, validateRequest(getAdminPaymentsSchema, "query"), adminPaymentController.exportAdminPaymentsExcel);
router.get(BACKEND_ROUTES.PAYMENT.DETAILS, validateRequest(getPaymentIdSchema, "params"), adminPaymentController.getAdminPaymentDetails);
router.post(BACKEND_ROUTES.PAYMENT.RECORD_PAYOUT,validateImage,validateRequest(getPaymentIdSchema, "params"),validateRequest(recordPayoutSchema, "body"),adminPaymentController.recordPayout);

export default router;
