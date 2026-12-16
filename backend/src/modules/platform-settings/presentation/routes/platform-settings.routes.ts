import { Router } from "express";
import { BACKEND_ROUTES } from "../../../../shared/constants/route.constants";
import { authMiddleware } from "../../../../app/middlewares/auth.middleware";
import { requireRole } from "../../../../app/middlewares/role.middleware";
import { validateRequest } from "../../../../app/middlewares/validate-request.middleware";
import { platformSettingsController } from "../../infrastructure/container/platform-settings.container";
import { updatePlatformSettingsSchema } from "../validators/update-platform-settings.schema";

const router = Router();

// Public routes
router.get(BACKEND_ROUTES.PLATFORM_SETTINGS.MAINTENANCE_STATUS, platformSettingsController.getMaintenanceStatus);
router.get(BACKEND_ROUTES.PLATFORM_SETTINGS.COMMISSION_RATE, platformSettingsController.getCommissionRate);

// Admin platform settings
router.get(BACKEND_ROUTES.PLATFORM_SETTINGS.ADMIN_SETTINGS,authMiddleware,requireRole("ADMIN"),platformSettingsController.getPlatformSettings);
router.patch(BACKEND_ROUTES.PLATFORM_SETTINGS.ADMIN_SETTINGS,authMiddleware,requireRole("ADMIN"),validateRequest(updatePlatformSettingsSchema),platformSettingsController.updatePlatformSettings);

export default router;
