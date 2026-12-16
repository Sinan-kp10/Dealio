import axiosInstance from "../../../app/lib/axios";
import { API_ROUTES } from "../../../constants/api-routes.constants";
import type { ApiResponse } from "../../../types/notification.types";
import type { CustomerDetails } from "../types/customer-details.types";
import type { EnterpriseDetails } from "../types/enterprise-details.types";
import type {  EnterpriseListParams, EnterpriseListResponse } from "../types/enterprise-management.types";
import type { CustomerListParams, CustomerListResponse,} from "../types/user-management.types";

export const getCustomers = async ( params: CustomerListParams): Promise<CustomerListResponse> => {
  
  const response = await axiosInstance.get<CustomerListResponse>(API_ROUTES.USER_MANAGEMENT.CUSTOMERS,{ params })

  return response.data;
}

export const suspendCustomerAccount = async (accountId : string, reason : string) : Promise<void> => {

  await axiosInstance.patch(API_ROUTES.USER_MANAGEMENT.CUSTOMER_SUSPEND(accountId),{reason})
}

export const reactivateCustomerAccount = async (accountId : string) : Promise<void> => {

  await axiosInstance.patch(API_ROUTES.USER_MANAGEMENT.CUSTOMER_REACTIVATE(accountId))
}

export const getEnterprise = async(params : EnterpriseListParams) : Promise<EnterpriseListResponse> => {

  const response = await axiosInstance.get<EnterpriseListResponse>(API_ROUTES.USER_MANAGEMENT.ENTERPRISES, {params})

  return response.data
}

export const suspendEnterpriseAccount = async (accountId : string, reason : string) : Promise<void> => {

  await axiosInstance.patch(API_ROUTES.USER_MANAGEMENT.ENTERPRISE_SUSPEND(accountId),{reason})
}

export const reactivateEnterpriseAccount = async (accountId : string) : Promise<void> => {

  await axiosInstance.patch(API_ROUTES.USER_MANAGEMENT.ENTERPRISE_REACTIVATE(accountId))
}

export const getEnterpriseDetails = async (enterpriseId: string): Promise<EnterpriseDetails> => {
  const response = await axiosInstance.get<ApiResponse<EnterpriseDetails>>(API_ROUTES.USER_MANAGEMENT.ENTERPRISE_DETAILS(enterpriseId));
  return response.data.data;
};

export const getCustomerDetails = async (customerId: string): Promise<CustomerDetails> => {
  const response = await axiosInstance.get<ApiResponse<CustomerDetails>>(API_ROUTES.USER_MANAGEMENT.CUSTOMER_DETAILS(customerId));
  return response.data.data;
};
