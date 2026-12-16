import { Router } from "express";
import { BACKEND_ROUTES } from "../../../../shared/constants/route.constants.js";
import { authMiddleware } from "../../../../app/middlewares/auth.middleware.js";
import { requireRole } from "../../../../app/middlewares/role.middleware.js";
import validateImage from "../../../../app/middlewares/validate-image.middleware.js";
import { validateRequest } from "../../../../app/middlewares/validate-request.middleware.js";
import { chatController } from "../../infrastructure/container/chat.container.js";
import { chatIdSchema } from "../validators/chat-id.schema.js";
import { getChatsSchema } from "../validators/get-chats.schema.js";
import { getMessagesSchema } from "../validators/get-messages.schema.js";
import { sendMessageSchema } from "../validators/send-message.schema.js";
import { startChatSchema } from "../validators/start-chat.schema.js";

const router = Router();

router.use(authMiddleware);
router.use(requireRole("CUSTOMER", "ENTERPRISE_MANAGER"));

router.get(BACKEND_ROUTES.CHAT.ROOT, validateRequest(getChatsSchema, "query"), chatController.getChats);
router.post(BACKEND_ROUTES.CHAT.ROOT, validateRequest(startChatSchema, "body"), chatController.startChat);
router.get(BACKEND_ROUTES.CHAT.MESSAGES, validateRequest(chatIdSchema, "params"), validateRequest(getMessagesSchema, "query"), chatController.getMessages);
router.post(BACKEND_ROUTES.CHAT.MESSAGES, validateRequest(chatIdSchema, "params"), validateImage, validateRequest(sendMessageSchema, "body"), chatController.sendMessage);

export default router;
