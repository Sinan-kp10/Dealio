import axiosInstance from "../../../app/lib/axios";
import type { ApiResponse } from "../../../types/notification.types";
import type {EnterpriseFinancialOverviewQuery,EnterpriseFinancialOverviewResponse} from "../types/enterprise-payment.types";

export const getEnterpriseFinancialOverview = async (params: EnterpriseFinancialOverviewQuery): Promise<EnterpriseFinancialOverviewResponse> => {
    const response = await axiosInstance.get<ApiResponse<EnterpriseFinancialOverviewResponse>>("/enterprise/payments/financial-overview", { params });
    return response.data.data;
};

export const exportEnterpriseFinancialPdf = async (params: Omit<EnterpriseFinancialOverviewQuery, "page" | "limit">): Promise<Blob> => {
    const response = await axiosInstance.get<Blob>("/enterprise/payments/financial-overview/export-pdf", { params, responseType: "blob" });
    return response.data;
};
