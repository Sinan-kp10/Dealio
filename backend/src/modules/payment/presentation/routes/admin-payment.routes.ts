import { Router } from "express";
import { authMiddleware } from "../../../../app/middlewares/auth.middleware";
import { requireRole } from "../../../../app/middlewares/role.middleware";
import { validateRequest } from "../../../../app/middlewares/validate-request.middleware";
import { adminPaymentController } from "../../infrastructure/container/payment.container";
import { getAdminPaymentsSchema } from "../validators/get-admin-payments.schema";
import { getPaymentIdSchema } from "../validators/get-payment-id.schema";

const router = Router();

router.use(authMiddleware);
router.use(requireRole("ADMIN"));

router.get("/", validateRequest(getAdminPaymentsSchema, "query"), adminPaymentController.getAdminPayments);
router.get("/export-pdf",validateRequest(getAdminPaymentsSchema, "query"),adminPaymentController.exportAdminPaymentsPdf);
router.get("/export-excel", validateRequest(getAdminPaymentsSchema, "query"), adminPaymentController.exportAdminPaymentsExcel);
router.get("/:paymentId", validateRequest(getPaymentIdSchema, "params"), adminPaymentController.getAdminPaymentDetails);

export default router;
