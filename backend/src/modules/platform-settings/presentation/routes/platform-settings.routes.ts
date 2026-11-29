import { Router } from "express";
import { authMiddleware } from "../../../../app/middlewares/auth.middleware";
import { requireRole } from "../../../../app/middlewares/role.middleware";
import { validateRequest } from "../../../../app/middlewares/validate-request.middleware";
import { platformSettingsController } from "../../infrastructure/container/platform-settings.container";
import { updateMaintenanceSchema } from "../validators/update-maintenance.schema";

const router = Router();

// Public maintenance status
router.get("/maintenance/status", platformSettingsController.getMaintenanceStatus);

// Admin maintenance settings
router.get("/admin/settings/maintenance",authMiddleware,requireRole("ADMIN"),platformSettingsController.getMaintenanceStatus);
router.patch("/admin/settings/maintenance",authMiddleware,requireRole("ADMIN"),validateRequest(updateMaintenanceSchema),platformSettingsController.updateMaintenanceStatus);

export default router;
