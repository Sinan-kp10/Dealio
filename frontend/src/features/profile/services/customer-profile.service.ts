import axiosInstance from "../../../app/lib/axios";
import { API_ROUTES } from "../../../constants/api-routes.constants";
import type {CustomerProfile, CustomerProfileResponse, UpdateCustomerProfile, UpdateCustomerProfileResponse} from "../types/customer.profile.types";

export const getCustomerProfile = async (): Promise<CustomerProfile> => {
  const response = await axiosInstance.get<CustomerProfileResponse>(API_ROUTES.PROFILE.CUSTOMER);
  return response.data.data;
}

export const updateCustomerProfile = async (payload: UpdateCustomerProfile): Promise<UpdateCustomerProfileResponse> => {
  const response = await axiosInstance.patch<UpdateCustomerProfileResponse>(API_ROUTES.PROFILE.CUSTOMER, payload)
  return response.data
}