import { Router } from "express";
import { BACKEND_ROUTES } from "../../../../shared/constants/route.constants";
import { authMiddleware } from "../../../../app/middlewares/auth.middleware";
import { requireRole } from "../../../../app/middlewares/role.middleware";
import { validateRequest } from "../../../../app/middlewares/validate-request.middleware";
import { enterpriseDashboardController } from "../../infrastructure/container/dashboard.container";
import { getEnterpriseDashboardSchema } from "../validators/get-enterprise-dashboard.schema";

const router = Router();

router.use(authMiddleware);
router.use(requireRole("ENTERPRISE_MANAGER"));

router.get(BACKEND_ROUTES.DASHBOARD.ROOT, validateRequest(getEnterpriseDashboardSchema, "query"), enterpriseDashboardController.getDashboard);

export default router;
