import axiosInstance from "../../../app/lib/axios";
import type { ApiResponse } from "../../../types/notification.types";
import type { AdminPaymentDetails } from "../types/admin-payment-details.types";
import type { AdminPaymentListQuery, AdminPaymentListResponse } from "../types/admin-payment.types";

export const getAdminPayments = async (params: AdminPaymentListQuery): Promise<AdminPaymentListResponse> => {
    const response = await axiosInstance.get<ApiResponse<AdminPaymentListResponse>>("/admin/payments", { params });
    return response.data.data;
};

export const exportAdminPaymentsPdf = async (params: Omit<AdminPaymentListQuery, "page" | "limit">): Promise<Blob> => {
    const response = await axiosInstance.get<Blob>("/admin/payments/export-pdf", { params, responseType: "blob" });
    return response.data;
};

export const exportAdminPaymentsExcel = async (params: Omit<AdminPaymentListQuery, "page" | "limit">): Promise<Blob> => {
    const response = await axiosInstance.get<Blob>("/admin/payments/export-excel", {params,responseType: "blob",});
    return response.data;
};

export const getAdminPaymentDetails = async (paymentId: string): Promise<AdminPaymentDetails> => {
    const response = await axiosInstance.get<ApiResponse<AdminPaymentDetails>>(`/admin/payments/${paymentId}`);
    return response.data.data;
};
