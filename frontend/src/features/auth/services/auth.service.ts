import axiosInstance from "../../../app/lib/axios";
import { API_ROUTES } from "../../../constants/api-routes.constants";
import type { CurrentUserResponse } from "../types/auth.types";
import type { CustomerSignupRequest, CustomerSignupResponse } from "../types/customerSignup.types";
import type { EnterpriseSignupRequest, EnterpriseSignupResponse } from "../types/enterpriseSignup.types";
import type { ForgottenPasswordRequest, ForgottenPasswordResponse } from "../types/forgottenPassword.types";
import type { LoginRequest, LoginResponse, LogoutResponse } from "../types/login.type";
import type { CustomerVerifyOtpResponse, EnterpriseVerifyOtpResponse, ResendOtpRequest, ResendOtpResponse, VerifyOtpRequest, VerifyPasswordResetOtpRequest, VerifyPasswordResetOtpResponse} from "../types/otp.types";
import type { ResetPasswordRequest, ResetPasswordResponse } from "../types/resetPassword.types";

export const registerCustomer = async(payload : CustomerSignupRequest) : Promise<CustomerSignupResponse> => {

    const response = await axiosInstance.post<CustomerSignupResponse>(API_ROUTES.AUTH.REGISTER_CUSTOMER, payload)

    return response.data
}

export const registerEnterprise = async (payload : EnterpriseSignupRequest) : Promise<EnterpriseSignupResponse> => {

    const response = await axiosInstance.post<EnterpriseSignupResponse>(API_ROUTES.AUTH.REGISTER_ENTERPRISE, payload)

    return response.data
}

export const verifyCustomerOtp = async (payload : VerifyOtpRequest) : Promise<CustomerVerifyOtpResponse> => {

    const response = await axiosInstance.post<CustomerVerifyOtpResponse>(API_ROUTES.AUTH.VERIFY_CUSTOMER_OTP, payload)

    return response.data
}

export const verifyEnterpriseOtp = async (payload : VerifyOtpRequest) : Promise<EnterpriseVerifyOtpResponse> => {

    const response = await axiosInstance.post<EnterpriseVerifyOtpResponse>(API_ROUTES.AUTH.VERIFY_ENTERPRISE_OTP, payload)

    return response.data
}

export const resendEmailOtp = async (payload : ResendOtpRequest) : Promise<ResendOtpResponse> => {

    const response = await axiosInstance.post<ResendOtpResponse>(API_ROUTES.AUTH.RESEND_EMAIL_OTP, payload)

    return response.data
}

export const login = async(payload : LoginRequest) : Promise<LoginResponse> => {

    const response = await axiosInstance.post<LoginResponse>(API_ROUTES.AUTH.LOGIN, payload)

    return response.data
}

export const forgotPassword = async(payload : ForgottenPasswordRequest) : Promise<ForgottenPasswordResponse> => {

    const response = await axiosInstance.post<ForgottenPasswordResponse>(API_ROUTES.AUTH.FORGOT_PASSWORD, payload)

    return response.data
}

export const verifyPasswordResetOtp = async ( payload: VerifyPasswordResetOtpRequest): Promise<VerifyPasswordResetOtpResponse> => {

    const response =  await axiosInstance.post<VerifyPasswordResetOtpResponse>(API_ROUTES.AUTH.VERIFY_PASSWORD_RESET_OTP, payload);

    return response.data;
}

export const resetPassword = async ( payload: ResetPasswordRequest): Promise<ResetPasswordResponse> => {
    const response = await axiosInstance.post<ResetPasswordResponse>(API_ROUTES.AUTH.RESET_PASSWORD, payload);

    return response.data;
};

export const logout = async (): Promise<LogoutResponse> => {
    const response = await axiosInstance.post<LogoutResponse>(API_ROUTES.AUTH.LOGOUT)

    return response.data;
};

export const getCurrentUser = async (): Promise<CurrentUserResponse> => {
  const response = await axiosInstance.get<CurrentUserResponse>(API_ROUTES.AUTH.ME)

  return response.data;
}


export const refreshToken = async (): Promise<void> => {
  await axiosInstance.post(API_ROUTES.AUTH.REFRESH);
};
