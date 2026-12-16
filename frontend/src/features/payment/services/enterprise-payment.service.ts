import axiosInstance from "../../../app/lib/axios";
import { API_ROUTES } from "../../../constants/api-routes.constants";
import type { ApiResponse } from "../../../types/notification.types";
import type {EnterpriseFinancialOverviewQuery,EnterpriseFinancialOverviewResponse} from "../types/enterprise-payment.types";

export const getEnterpriseFinancialOverview = async (params: EnterpriseFinancialOverviewQuery): Promise<EnterpriseFinancialOverviewResponse> => {
    const response = await axiosInstance.get<ApiResponse<EnterpriseFinancialOverviewResponse>>(API_ROUTES.PAYMENT.ENTERPRISE_FINANCIAL_OVERVIEW, { params });
    return response.data.data;
};

export const exportEnterpriseFinancialPdf = async (params: Omit<EnterpriseFinancialOverviewQuery, "page" | "limit">): Promise<Blob> => {
    const response = await axiosInstance.get<Blob>(API_ROUTES.PAYMENT.ENTERPRISE_EXPORT_PDF, { params, responseType: "blob" });
    return response.data;
};
