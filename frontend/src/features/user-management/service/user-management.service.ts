import axiosInstance from "../../../app/lib/axios";
import type { ApiResponse } from "../../../types/notification.types";
import type { CustomerDetails } from "../types/customer-details.types";
import type { EnterpriseDetails } from "../types/enterprise-details.types";
import type {  EnterpriseListParams, EnterpriseListResponse } from "../types/enterprise-management.types";
import type { CustomerListParams, CustomerListResponse,} from "../types/user-management.types";

export const getCustomers = async ( params: CustomerListParams): Promise<CustomerListResponse> => {
  
  const response = await axiosInstance.get<CustomerListResponse>("/admin/customers",{ params })

  return response.data;
}

export const suspendCustomerAccount = async (accountId : string, reason : string) : Promise<void> => {

  await axiosInstance.patch(`/admin/customers/${accountId}/suspend`,{reason})
}

export const reactivateCustomerAccount = async (accountId : string) : Promise<void> => {

  await axiosInstance.patch(`/admin/customers/${accountId}/reactivate`)
}

export const getEnterprise = async(params : EnterpriseListParams) : Promise<EnterpriseListResponse> => {

  const response = await axiosInstance.get<EnterpriseListResponse>("/admin/enterprises", {params})

  return response.data
}

export const suspendEnterpriseAccount = async (accountId : string, reason : string) : Promise<void> => {

  await axiosInstance.patch(`/admin/enterprises/${accountId}/suspend`,{reason})
}

export const reactivateEnterpriseAccount = async (accountId : string) : Promise<void> => {

  await axiosInstance.patch(`/admin/enterprises/${accountId}/reactivate`)
}

export const getEnterpriseDetails = async (enterpriseId: string): Promise<EnterpriseDetails> => {
  const response = await axiosInstance.get<ApiResponse<EnterpriseDetails>>(`/admin/enterprises/${enterpriseId}/details`);
  return response.data.data;
};

export const getCustomerDetails = async (customerId: string): Promise<CustomerDetails> => {
  const response = await axiosInstance.get<ApiResponse<CustomerDetails>>(`/admin/customers/${customerId}/details`);
  return response.data.data;
};
