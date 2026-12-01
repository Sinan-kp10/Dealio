import { Router } from "express";
import { authMiddleware } from "../../../../app/middlewares/auth.middleware";
import { requireRole } from "../../../../app/middlewares/role.middleware";
import { validateRequest } from "../../../../app/middlewares/validate-request.middleware";
import { paymentController } from "../../infrastructure/container/payment.container";
import { getCheckoutSchema } from "../validators/get-checkout.schema";

const router = Router();

router.use(authMiddleware);
router.use(requireRole("CUSTOMER"));

router.get("/checkout/:quotationId",validateRequest(getCheckoutSchema, "params"),paymentController.getCheckoutSummary);

export default router;
