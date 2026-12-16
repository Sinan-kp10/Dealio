import axiosInstance from "../../../../app/lib/axios";
import { API_ROUTES } from "../../../../constants/api-routes.constants";
import type { CustomerRecentQuotationsResponse } from "../../types/customer/customer-home.types";

export const getCustomerRecentQuotations = async (): Promise<CustomerRecentQuotationsResponse> => {
  const response = await axiosInstance.get<CustomerRecentQuotationsResponse>(API_ROUTES.HOME.CUSTOMER_RECENT_QUOTATIONS);
  return response.data;
};
