import { Router } from "express";
import { BACKEND_ROUTES } from "../../../../shared/constants/route.constants";
import { authMiddleware } from "../../../../app/middlewares/auth.middleware";
import { requireRole } from "../../../../app/middlewares/role.middleware";
import { validateRequest } from "../../../../app/middlewares/validate-request.middleware";
import { enterprisePaymentController } from "../../infrastructure/container/payment.container";
import { getEnterpriseFinancialOverviewSchema } from "../validators/get-enterprise-financial-overview.schema";

const router = Router();

router.use(authMiddleware);
router.use(requireRole("ENTERPRISE_MANAGER"));

router.get(BACKEND_ROUTES.PAYMENT.FINANCIAL_OVERVIEW, validateRequest(getEnterpriseFinancialOverviewSchema, "query"), enterprisePaymentController.getFinancialOverview);
router.get(BACKEND_ROUTES.PAYMENT.FINANCIAL_OVERVIEW_EXPORT_PDF, validateRequest(getEnterpriseFinancialOverviewSchema, "query"), enterprisePaymentController.exportFinancialOverviewPdf);

export default router;
