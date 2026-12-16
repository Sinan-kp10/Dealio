import { Router } from "express";
import { BACKEND_ROUTES } from "../../../../../shared/constants/route.constants";
import { authMiddleware } from "../../../../../app/middlewares/auth.middleware";
import { validateRequest } from "../../../../../app/middlewares/validate-request.middleware";
import { authLimiter, otpRateLimiter, resendOtpRateLimiter } from "../../../../../app/middlewares/rate-limiter.middleware";
import { accountController,authenticatedUserController,loginController,otpController,passwordResetController,refreshTokenController,registrationController,} from "../../../infrastructure/container/auth.container";
import { registerCustomerSchema } from "../validators/register-customer.schema";
import { registerEnterpriseSchema } from "../validators/register-enterprise.schema";
import { verifyOtpSchema } from "../validators/verify-otp.validator";
import { resendOtpSchema } from "../validators/resend-otp.schema";
import { loginSchema } from "../validators/login.schema";
import { emailSchema } from "../validators/email.schema";
import { resetPasswordSchema } from "../validators/reset-password.schema";
import { changePasswordSchema } from "../validators/change-password.schema";
import { requestEmailChangeSchema } from "../validators/request-email-change.schema";
import { verifyEmailChangeSchema } from "../validators/verify-email-change.schema";
import { requestPhoneOtpSchema } from "../validators/request-phone-otp.schema";
import { verifyPhoneOtpSchema } from "../validators/verify-phone-otp.schema";

const authRouter = Router();

//Registration
authRouter.post(BACKEND_ROUTES.AUTH.REGISTER_CUSTOMER, authLimiter, validateRequest(registerCustomerSchema), registrationController.registerCustomer);
authRouter.post(BACKEND_ROUTES.AUTH.REGISTER_ENTERPRISE, authLimiter, validateRequest(registerEnterpriseSchema), registrationController.registerEnterprise);

// Registration Email OTP Verification
authRouter.post(BACKEND_ROUTES.AUTH.VERIFY_CUSTOMER_OTP, otpRateLimiter, validateRequest(verifyOtpSchema), otpController.verifyCustomerOtp);
authRouter.post(BACKEND_ROUTES.AUTH.VERIFY_ENTERPRISE_OTP, otpRateLimiter, validateRequest(verifyOtpSchema), otpController.verifyEnterpriseOtp);
authRouter.post(BACKEND_ROUTES.AUTH.RESEND_EMAIL_OTP, resendOtpRateLimiter, validateRequest(resendOtpSchema), otpController.resendOtp);

//Authentication
authRouter.post(BACKEND_ROUTES.AUTH.LOGIN, validateRequest(loginSchema), loginController.login);
authRouter.post(BACKEND_ROUTES.AUTH.REFRESH, refreshTokenController.refresh);
authRouter.post(BACKEND_ROUTES.AUTH.LOGOUT, authMiddleware, loginController.logout);
authRouter.get(BACKEND_ROUTES.AUTH.ME, authMiddleware, authenticatedUserController.getAuthenticatedUser);

// Password Reset
authRouter.post(BACKEND_ROUTES.AUTH.FORGOT_PASSWORD, validateRequest(emailSchema), passwordResetController.forgotPassword);
authRouter.post(BACKEND_ROUTES.AUTH.VERIFY_PASSWORD_RESET_OTP, otpRateLimiter, validateRequest(verifyOtpSchema), passwordResetController.verifyPasswordResetOtp);
authRouter.post(BACKEND_ROUTES.AUTH.RESET_PASSWORD, validateRequest(resetPasswordSchema), passwordResetController.resetPassword);
authRouter.post(BACKEND_ROUTES.AUTH.CHANGE_PASSWORD, authMiddleware, validateRequest(changePasswordSchema), passwordResetController.changePassword);

// Email Change
authRouter.post(BACKEND_ROUTES.AUTH.REQUEST_EMAIL_CHANGE, authMiddleware, otpRateLimiter, validateRequest(requestEmailChangeSchema), accountController.requestEmailChange);
authRouter.post(BACKEND_ROUTES.AUTH.VERIFY_EMAIL_CHANGE, authMiddleware, otpRateLimiter, validateRequest(verifyEmailChangeSchema), accountController.verifyEmailChange);
authRouter.post(BACKEND_ROUTES.AUTH.RESEND_EMAIL_CHANGE_OTP, authMiddleware, resendOtpRateLimiter, accountController.resendEmailChangeOtp);

// Phone Number Verification
authRouter.post(BACKEND_ROUTES.AUTH.REQUEST_PHONE_OTP, authMiddleware, otpRateLimiter, validateRequest(requestPhoneOtpSchema), accountController.requestPhoneOtp);
authRouter.post(BACKEND_ROUTES.AUTH.VERIFY_PHONE_OTP, authMiddleware, otpRateLimiter, validateRequest(verifyPhoneOtpSchema), accountController.verifyPhoneOtp);
authRouter.post(BACKEND_ROUTES.AUTH.RESEND_PHONE_OTP, authMiddleware, resendOtpRateLimiter, accountController.resendPhoneOtp);

export { authRouter };
