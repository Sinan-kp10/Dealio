import axiosInstance from "../../../app/lib/axios";
import type { ApiResponse } from "../../../types/notification.types";
import type { CustomerPaymentHistoryQuery, CustomerPaymentHistoryResponse } from "../types/payment-history.types";
import type {
    CheckoutSummary,
    CreatePaymentPayload,
    CreatePaymentResponse,
    FailPaymentPayload,
    FailPaymentResponse,
    VerifyPaymentPayload,
    VerifyPaymentResponse,
} from "../types/payment.types";


export const getCustomerPaymentHistory = async (params: CustomerPaymentHistoryQuery): Promise<CustomerPaymentHistoryResponse> => {
    const response = await axiosInstance.get<ApiResponse<CustomerPaymentHistoryResponse>>("/customer/payments", { params });
    return response.data.data;
};

export const getCheckoutSummary = async (quotationId: string): Promise<CheckoutSummary> => {
    const response = await axiosInstance.get<ApiResponse<CheckoutSummary>>(`/customer/payments/checkout/${quotationId}`);
    return response.data.data;
};

export const createPayment = async (payload: CreatePaymentPayload): Promise<CreatePaymentResponse> => {
    const response = await axiosInstance.post<ApiResponse<CreatePaymentResponse>>("/customer/payments", payload);
    return response.data.data;
};

export const verifyPayment = async (payload: VerifyPaymentPayload): Promise<VerifyPaymentResponse> => {
    const response = await axiosInstance.post<ApiResponse<VerifyPaymentResponse>>("/customer/payments/verify", payload);
    return response.data.data;
};

export const failPayment = async (payload: FailPaymentPayload): Promise<FailPaymentResponse> => {
    const response = await axiosInstance.post<ApiResponse<FailPaymentResponse>>("/customer/payments/fail", payload);
    return response.data.data;
};

export const downloadPaymentReceipt = async (paymentId: string): Promise<Blob> => {
    const response = await axiosInstance.get<Blob>(`/customer/payments/${paymentId}/receipt`, {
        responseType: "blob",
    });
    return response.data;
};
