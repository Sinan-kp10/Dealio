import { Router } from "express";
import { BACKEND_ROUTES } from "../../../../shared/constants/route.constants.js";
import { authMiddleware } from "../../../../app/middlewares/auth.middleware.js";
import { notificationController } from "../../infrastructure/container/notification.container.js";
import { validateRequest } from "../../../../app/middlewares/validate-request.middleware.js";
import { getNotificationsSchema } from "../validators/get-notifications.schema.js";
import { notificationIdSchema } from "../validators/notification-id.schema.js";

const router = Router();

router.use(authMiddleware);

router.get(BACKEND_ROUTES.NOTIFICATION.UNREAD_COUNT, notificationController.getUnreadCount);
router.get(BACKEND_ROUTES.NOTIFICATION.ROOT, validateRequest(getNotificationsSchema, "query"), notificationController.getNotifications);
router.patch(BACKEND_ROUTES.NOTIFICATION.READ_ALL, notificationController.markAllNotificationsAsRead);
router.patch(BACKEND_ROUTES.NOTIFICATION.MARK_READ, validateRequest(notificationIdSchema, "params"), notificationController.markNotificationAsRead);

export default router;