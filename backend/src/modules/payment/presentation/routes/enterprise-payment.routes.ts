import { Router } from "express";
import { authMiddleware } from "../../../../app/middlewares/auth.middleware";
import { requireRole } from "../../../../app/middlewares/role.middleware";
import { validateRequest } from "../../../../app/middlewares/validate-request.middleware";
import { enterprisePaymentController } from "../../infrastructure/container/payment.container";
import { getEnterpriseFinancialOverviewSchema } from "../validators/get-enterprise-financial-overview.schema";

const router = Router();

router.use(authMiddleware);
router.use(requireRole("ENTERPRISE_MANAGER"));

router.get("/financial-overview", validateRequest(getEnterpriseFinancialOverviewSchema, "query"), enterprisePaymentController.getFinancialOverview);
router.get("/financial-overview/export-pdf", validateRequest(getEnterpriseFinancialOverviewSchema, "query"), enterprisePaymentController.exportFinancialOverviewPdf);

export default router;
