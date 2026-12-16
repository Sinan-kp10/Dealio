import { useLocation, useNavigate } from "react-router-dom"
import { APP_ROUTES } from "../../../constants/routes.constants";
import { isPassswordResetOtpState } from "../utils/registration-verification-state";
import { useEffect } from "react";
import { resendEmailOtp, verifyPasswordResetOtp } from "../services/auth.service";
import { toast } from "react-toastify";
import { handleApiError } from "../../../utils/errorHandler";
import OtpVerificationForm from "../components/OtpVerificationForm";
import { OTP_COUNTDOWN_KEYS } from "../utils/otp-countdown-keys";

function VerifyPasswordResetOtpPage(){

    const location = useLocation()
    const navigate = useNavigate()

    const state = location.state;
    const isValidState = isPassswordResetOtpState(state)

    useEffect(() => {
        if (!isValidState) {
            navigate(APP_ROUTES.AUTH.LOGIN, { replace: true });
        }
    }, [isValidState, navigate]);

    if (!isValidState) {
        return null;
    }
    const { email } = state;


    const onSubmit = async(otp : string) => {
        const response = await verifyPasswordResetOtp({ email , otp})
        toast.success(response.message)

        navigate(APP_ROUTES.AUTH.RESET_PASSWORD, {
            replace: true,
            state: {
                resetToken: response.data.resetToken,
            },
        })
    }

    const handleResendOtp = async () => {
        try {
            const response = await resendEmailOtp({email, purpose: "PASSWORD_RESET" })

            toast.success(response.message)

        } catch (error) {

            handleApiError(error, "Failed to resend OTP");
        }
    }


    return (
        <main className="min-h-screen w-full">
            <OtpVerificationForm
                email={email}
                title="Verify Reset Code"
                countdownKey={`${OTP_COUNTDOWN_KEYS.PASSWORD_RESET}:${email.trim().toLowerCase()}`}
                onSubmit={onSubmit}
                onResend={handleResendOtp}
            />
        </main>
    );

}

export default VerifyPasswordResetOtpPage