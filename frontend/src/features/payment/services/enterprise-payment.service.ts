import axiosInstance from "../../../app/lib/axios";
import type { ApiResponse } from "../../../types/notification.types";
import type { EnterpriseFinancialOverviewQuery, EnterpriseFinancialOverviewResponse} from "../types/enterprise-payment.types";

export const getEnterpriseFinancialOverview = async (params: EnterpriseFinancialOverviewQuery): Promise<EnterpriseFinancialOverviewResponse> => {
    const response = await axiosInstance.get<ApiResponse<EnterpriseFinancialOverviewResponse>>("/enterprise/payments/financial-overview", { params });
    return response.data.data;
};
