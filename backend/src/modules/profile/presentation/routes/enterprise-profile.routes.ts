import { Router } from "express";
import { BACKEND_ROUTES } from "../../../../shared/constants/route.constants";
import { authMiddleware } from "../../../../app/middlewares/auth.middleware";
import { requireRole } from "../../../../app/middlewares/role.middleware";
import validateImage from "../../../../app/middlewares/validate-image.middleware";
import { enterpriseBankRecordController, enterpriseKycController, enterpriseProfileController } from "../../infrastructure/container/profile.container";
import { validateRequest } from "../../../../app/middlewares/validate-request.middleware";
import { CreateEnterpriseKycSchema } from "../validators/create-enterprise-kyc.schema";
import { UpdateEnterpriseKycSchema } from "../validators/update-enterprise-kyc.schema";
import { UpdateEnterpriseDetailsSchema } from "../validators/update-enterprise-details.schema";
import { CreateEnterpriseBankRecordSchema } from "../validators/create-enterprise-bank-record.schema";
import { UpdateEnterpriseBankRecordSchema } from "../validators/update-enterprise-bank-record.schema";

const router = Router();

router.use(authMiddleware)
router.use(requireRole("ENTERPRISE_MANAGER"))
router.get(BACKEND_ROUTES.PROFILE.PROFILE, enterpriseProfileController.getProfile)
router.patch(BACKEND_ROUTES.PROFILE.PROFILE, validateRequest(UpdateEnterpriseDetailsSchema), enterpriseProfileController.updateDetails)

router.get(BACKEND_ROUTES.PROFILE.KYC, enterpriseKycController.getKyc)
router.post(BACKEND_ROUTES.PROFILE.KYC, validateImage, validateRequest(CreateEnterpriseKycSchema), enterpriseKycController.addKyc)
router.patch(BACKEND_ROUTES.PROFILE.KYC, validateImage, validateRequest(UpdateEnterpriseKycSchema), enterpriseKycController.updateKyc)

router.get(BACKEND_ROUTES.PROFILE.BANK_RECORD, enterpriseBankRecordController.getBankRecord)
router.post(BACKEND_ROUTES.PROFILE.BANK_RECORD, validateRequest(CreateEnterpriseBankRecordSchema), enterpriseBankRecordController.addBankRecord)
router.patch(BACKEND_ROUTES.PROFILE.BANK_RECORD, validateRequest(UpdateEnterpriseBankRecordSchema), enterpriseBankRecordController.updateBankRecord)

export default router