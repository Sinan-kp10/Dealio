import { Router } from "express";
import { authMiddleware } from "../../../../app/middlewares/auth.middleware";
import { requireRole } from "../../../../app/middlewares/role.middleware";
import { validateRequest } from "../../../../app/middlewares/validate-request.middleware";
import { platformSettingsController } from "../../infrastructure/container/platform-settings.container";
import { updatePlatformSettingsSchema } from "../validators/update-platform-settings.schema";

const router = Router();

// Public routes
router.get("/maintenance/status", platformSettingsController.getMaintenanceStatus);
router.get("/platform-settings/commission-rate", platformSettingsController.getCommissionRate);

// Admin platform settings
router.get("/admin/settings",authMiddleware,requireRole("ADMIN"),platformSettingsController.getPlatformSettings);
router.patch("/admin/settings",authMiddleware,requireRole("ADMIN"),validateRequest(updatePlatformSettingsSchema),platformSettingsController.updatePlatformSettings);

export default router;
