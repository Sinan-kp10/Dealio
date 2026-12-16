import axiosInstance from "../../../app/lib/axios";
import { API_ROUTES } from "../../../constants/api-routes.constants";
import type {
  ChangePassword,
  ChangePasswordResponse,
  RequestEmailChangePayload,
  RequestEmailChangeResponse,
  ResendEmailChangeOtpResponse,
  VerifyEmailChangePayload,
  VerifyEmailChangeResponse,
  RequestPhoneOtpPayload,
  RequestPhoneOtpResponse,
  VerifyPhoneOtpPayload,
  VerifyPhoneOtpResponse,
  ResendPhoneOtpResponse,
} from "../types/users-account-settings.types";

export const changePassword = async (payload: ChangePassword): Promise<ChangePasswordResponse> => {
  const response = await axiosInstance.post<ChangePasswordResponse>(API_ROUTES.AUTH.CHANGE_PASSWORD, payload);
  return response.data;
}

export const requestEmailChange = async (payload: RequestEmailChangePayload): Promise<RequestEmailChangeResponse> => {
  const response = await axiosInstance.post<RequestEmailChangeResponse>(API_ROUTES.AUTH.REQUEST_EMAIL_CHANGE, payload);
  return response.data;
}

export const verifyEmailChange = async (payload: VerifyEmailChangePayload): Promise<VerifyEmailChangeResponse> => {
  const response = await axiosInstance.post<VerifyEmailChangeResponse>(API_ROUTES.AUTH.VERIFY_EMAIL_CHANGE, payload);
  return response.data;
}

export const resendEmailChangeOtp = async (): Promise<ResendEmailChangeOtpResponse> => {
  const response = await axiosInstance.post<ResendEmailChangeOtpResponse>(API_ROUTES.AUTH.RESEND_EMAIL_CHANGE_OTP);
  return response.data;
}

export const requestPhoneOtp = async (payload: RequestPhoneOtpPayload): Promise<RequestPhoneOtpResponse> => {
  const response = await axiosInstance.post<RequestPhoneOtpResponse>(API_ROUTES.AUTH.REQUEST_PHONE_OTP, payload);
  return response.data;
}

export const verifyPhoneOtp = async (payload: VerifyPhoneOtpPayload): Promise<VerifyPhoneOtpResponse> => {
  const response = await axiosInstance.post<VerifyPhoneOtpResponse>(API_ROUTES.AUTH.VERIFY_PHONE_OTP, payload);
  return response.data;
}

export const resendPhoneOtp = async (): Promise<ResendPhoneOtpResponse> => {
  const response = await axiosInstance.post<ResendPhoneOtpResponse>(API_ROUTES.AUTH.RESEND_PHONE_OTP);
  return response.data;
}