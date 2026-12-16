import { Router } from "express";
import { BACKEND_ROUTES } from "../../../../shared/constants/route.constants.js";
import { authMiddleware } from "../../../../app/middlewares/auth.middleware.js";
import { requireRole } from "../../../../app/middlewares/role.middleware.js";
import { validateRequest } from "../../../../app/middlewares/validate-request.middleware.js";
import { profileVerificationController } from "../../infrastructure/container/profile.container.js";
import { getPendingEnterprisesSchema } from "../validators/get-pending-enterprises.schema.js";
import { getEnterpriseIdSchema } from "../validators/get-enterprise-approval-details.schema.js";
import { rejectVerificationSchema } from "../validators/reject-enterprise-kyc.schema.js";

const router = Router();

router.use(authMiddleware);
router.use(requireRole("ADMIN"));

router.get(BACKEND_ROUTES.PROFILE.PENDING,validateRequest(getPendingEnterprisesSchema, "query"),profileVerificationController.getPendingEnterprises);
router.get(BACKEND_ROUTES.PROFILE.APPROVAL_DETAILS,validateRequest(getEnterpriseIdSchema, "params"),profileVerificationController.getEnterpriseApprovalDetails);
router.post(BACKEND_ROUTES.PROFILE.VERIFY_KYC, validateRequest(getEnterpriseIdSchema, "params"), profileVerificationController.verifyEnterpriseKyc)
router.post(BACKEND_ROUTES.PROFILE.REJECT_KYC, validateRequest(getEnterpriseIdSchema, "params"), validateRequest(rejectVerificationSchema, "body"), profileVerificationController.rejectEnterpriseKyc);
router.post(BACKEND_ROUTES.PROFILE.VERIFY_BANK, validateRequest(getEnterpriseIdSchema, "params"), profileVerificationController.verifyEnterpriseBankRecord);
router.post(BACKEND_ROUTES.PROFILE.REJECT_BANK, validateRequest(getEnterpriseIdSchema, "params"), validateRequest(rejectVerificationSchema, "body"), profileVerificationController.rejectEnterpriseBankRecord);

export default router;
