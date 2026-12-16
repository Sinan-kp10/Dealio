import { Router } from "express";
import { BACKEND_ROUTES } from "../../../../shared/constants/route.constants";
import { validateRequest } from "../../../../app/middlewares/validate-request.middleware";
import { suspendAccountSchema } from "../validators/suspend-account.schema";
import { getCustomerSchema } from "../validators/get-customer.schema";
import { getCustomerDetailsSchema } from "../validators/get-customer-details.schema";
import { userManagementController } from "../../infrastructure/container/user-management.container";
import { getEnterpriseSchema } from "../validators/get-enterprise.schema";
import { getEnterpriseDetailsSchema } from "../validators/get-enterprise-details.schema";
import { authMiddleware } from "../../../../app/middlewares/auth.middleware";
import { requireRole } from "../../../../app/middlewares/role.middleware";

const router = Router();

router.use(authMiddleware);
router.use(requireRole("ADMIN"));

router.get(BACKEND_ROUTES.USER_MANAGEMENT.CUSTOMERS, validateRequest(getCustomerSchema, "query"), userManagementController.getCustomers);
router.get(BACKEND_ROUTES.USER_MANAGEMENT.CUSTOMER_DETAILS, validateRequest(getCustomerDetailsSchema, "params"), userManagementController.getCustomerDetails);
router.patch(BACKEND_ROUTES.USER_MANAGEMENT.CUSTOMER_SUSPEND, validateRequest(suspendAccountSchema), userManagementController.suspendAccount);
router.patch(BACKEND_ROUTES.USER_MANAGEMENT.CUSTOMER_REACTIVATE, userManagementController.reactivateAccount);

router.get(BACKEND_ROUTES.USER_MANAGEMENT.ENTERPRISES, validateRequest(getEnterpriseSchema, "query"), userManagementController.getEnterprise);
router.get(BACKEND_ROUTES.USER_MANAGEMENT.ENTERPRISE_DETAILS, validateRequest(getEnterpriseDetailsSchema, "params"), userManagementController.getEnterpriseDetails);
router.patch(BACKEND_ROUTES.USER_MANAGEMENT.ENTERPRISE_SUSPEND, validateRequest(suspendAccountSchema), userManagementController.suspendAccount);
router.patch(BACKEND_ROUTES.USER_MANAGEMENT.ENTERPRISE_REACTIVATE, userManagementController.reactivateAccount);

export default router;
