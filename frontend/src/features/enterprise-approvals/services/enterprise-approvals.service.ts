import axiosInstance from "../../../app/lib/axios";
import { API_ROUTES } from "../../../constants/api-routes.constants";
import type {PendingEnterpriseListParams,PendingEnterpriseListResponse,} from "../types/enterprise-approvals.types";
import type {EnterpriseApprovalDetailsResponse,} from "../types/enterprise-approval-details.types";

export const getPendingEnterprises = async (params?: PendingEnterpriseListParams): Promise<PendingEnterpriseListResponse> => {
    const response = await axiosInstance.get<PendingEnterpriseListResponse>(API_ROUTES.ENTERPRISE_APPROVALS.PENDING,{ params })
    return response.data;
};

export const getEnterpriseApprovalDetails = async (enterpriseId: string): Promise<EnterpriseApprovalDetailsResponse> => {
    const response = await axiosInstance.get<EnterpriseApprovalDetailsResponse>(API_ROUTES.ENTERPRISE_APPROVALS.DETAILS(enterpriseId));
    return response.data;
};

export const verifyEntepriseKyc = async (enterpriseId: string): Promise<void> => {
    await axiosInstance.post<void>(API_ROUTES.ENTERPRISE_APPROVALS.VERIFY_KYC(enterpriseId));
};

export const rejectEntepriseKyc = async (enterpriseId: string, reason : string): Promise<void> => {
    await axiosInstance.post<void>(API_ROUTES.ENTERPRISE_APPROVALS.REJECT_KYC(enterpriseId), { reason });
};

export const verifyEnterpriseBankRecord = async (enterpriseId: string): Promise<void> => {
    await axiosInstance.post<void>(API_ROUTES.ENTERPRISE_APPROVALS.VERIFY_BANK(enterpriseId));
};

export const rejectEnterpriseBankRecord = async (enterpriseId: string, reason: string): Promise<void> => {
    await axiosInstance.post<void>(API_ROUTES.ENTERPRISE_APPROVALS.REJECT_BANK(enterpriseId), { reason });
};

