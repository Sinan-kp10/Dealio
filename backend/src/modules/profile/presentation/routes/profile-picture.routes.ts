import { Router } from "express";
import { BACKEND_ROUTES } from "../../../../shared/constants/route.constants";
import { authMiddleware } from "../../../../app/middlewares/auth.middleware";
import validateProfilePicture from "../../../../app/middlewares/validate-image.middleware";
import { profilePictureController } from "../../infrastructure/container/profile.container";

const router = Router();

router.use(authMiddleware);

router.put(BACKEND_ROUTES.PROFILE.PICTURE,validateProfilePicture,profilePictureController.updateProfilePicture)
router.delete(BACKEND_ROUTES.PROFILE.PICTURE, profilePictureController.removeProfilePicture)

export default router;
