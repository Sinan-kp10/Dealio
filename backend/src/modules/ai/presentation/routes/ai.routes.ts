import { Router } from "express";
import { BACKEND_ROUTES } from "../../../../shared/constants/route.constants.js";
import { authMiddleware } from "../../../../app/middlewares/auth.middleware.js";
import { requireRole } from "../../../../app/middlewares/role.middleware.js";
import { validateRequest } from "../../../../app/middlewares/validate-request.middleware.js";
import { generateChatbotResponseSchema } from "../validator/generate-chatbot-response.schema.js";
import { aiController } from "../../infrastructure/container/ai-container.js";

const router = Router();

router.use(authMiddleware);
router.use(requireRole("CUSTOMER", "ENTERPRISE_MANAGER"));

router.post(BACKEND_ROUTES.AI.CHAT, validateRequest(generateChatbotResponseSchema, "body"), aiController.generateChatbotResponse);
router.get(BACKEND_ROUTES.AI.MESSAGES, aiController.getMessages);

export default router;