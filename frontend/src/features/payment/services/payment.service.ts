import axiosInstance from "../../../app/lib/axios";
import { API_ROUTES } from "../../../constants/api-routes.constants";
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
    const response = await axiosInstance.get<ApiResponse<CustomerPaymentHistoryResponse>>(API_ROUTES.PAYMENT.CUSTOMER_LIST, { params });
    return response.data.data;
};

export const getCheckoutSummary = async (quotationId: string): Promise<CheckoutSummary> => {
    const response = await axiosInstance.get<ApiResponse<CheckoutSummary>>(API_ROUTES.PAYMENT.CUSTOMER_CHECKOUT(quotationId));
    return response.data.data;
};

export const createPayment = async (payload: CreatePaymentPayload): Promise<CreatePaymentResponse> => {
    const response = await axiosInstance.post<ApiResponse<CreatePaymentResponse>>(API_ROUTES.PAYMENT.CUSTOMER_CREATE, payload);
    return response.data.data;
};

export const verifyPayment = async (payload: VerifyPaymentPayload): Promise<VerifyPaymentResponse> => {
    const response = await axiosInstance.post<ApiResponse<VerifyPaymentResponse>>(API_ROUTES.PAYMENT.CUSTOMER_VERIFY, payload);
    return response.data.data;
};

export const failPayment = async (payload: FailPaymentPayload): Promise<FailPaymentResponse> => {
    const response = await axiosInstance.post<ApiResponse<FailPaymentResponse>>(API_ROUTES.PAYMENT.CUSTOMER_FAIL, payload);
    return response.data.data;
};

export const downloadPaymentReceipt = async (paymentId: string): Promise<Blob> => {
    const response = await axiosInstance.get<Blob>(API_ROUTES.PAYMENT.CUSTOMER_RECEIPT(paymentId), {
        responseType: "blob",
    });
    return response.data;
};
