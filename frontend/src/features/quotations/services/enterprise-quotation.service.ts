import axiosInstance from "../../../app/lib/axios";
import { API_ROUTES } from "../../../constants/api-routes.constants";
import type { AvailableQuotationParams, AvailableQuotationsResponse, MarkNotInterestedResponse } from "../types/enterprise-available-quotation.types";
import type { AvailableQuotationDetailsResponse } from "../types/enterprise-available-quotation-details.types";
import type { CreateEnterpriseProposalPayload, CreateEnterpriseProposalResponse, WithdrawEnterpriseProposalResponse } from "../types/enterprise-proposal.types";
import type { EnterpriseAcceptedProposalParams, EnterpriseAcceptedProposalsResponse } from "../types/enterprise-accepted-proposal.types";
import type { EnterpriseAcceptedProposalDetailsResponse, EnterpriseAcceptedProposalQuotationDetailsResponse } from "../types/enterprise-accepted-proposal-details.types";

export const getAvailableEnterpriseQuotations = async (params?: AvailableQuotationParams): Promise<AvailableQuotationsResponse> => {
  const response = await axiosInstance.get<AvailableQuotationsResponse>(API_ROUTES.QUOTATIONS.ENTERPRISE_ROOT, { params });
  return response.data;
};

export const getEnterpriseAvailableQuotationDetails = async (id: string): Promise<AvailableQuotationDetailsResponse> => {
  const response = await axiosInstance.get<AvailableQuotationDetailsResponse>(API_ROUTES.QUOTATIONS.ENTERPRISE_BY_ID(id));
  return response.data;
};

export const markQuotationNotInterested = async (quotationId: string): Promise<MarkNotInterestedResponse> => {
  const response = await axiosInstance.post<MarkNotInterestedResponse>(API_ROUTES.QUOTATIONS.ENTERPRISE_NOT_INTERESTED(quotationId));
  return response.data;
};

export const submitEnterpriseProposal = async (quotationId: string, payload: CreateEnterpriseProposalPayload): Promise<CreateEnterpriseProposalResponse> => {
  const response = await axiosInstance.post<CreateEnterpriseProposalResponse>(API_ROUTES.QUOTATIONS.ENTERPRISE_PROPOSALS(quotationId), payload);
  return response.data;
};

export const withdrawEnterpriseProposal = async (proposalId: string): Promise<WithdrawEnterpriseProposalResponse> => {
  const response = await axiosInstance.patch<WithdrawEnterpriseProposalResponse>(API_ROUTES.QUOTATIONS.ENTERPRISE_PROPOSAL_WITHDRAW(proposalId));
  return response.data;
};

export const getEnterpriseAcceptedProposals = async (params?: EnterpriseAcceptedProposalParams): Promise<EnterpriseAcceptedProposalsResponse> => {
  const response = await axiosInstance.get<EnterpriseAcceptedProposalsResponse>(API_ROUTES.QUOTATIONS.ENTERPRISE_ACCEPTED_REQUESTS, { params });
  return response.data;
};

export const getEnterpriseAcceptedProposalDetails = async (proposalId: string): Promise<EnterpriseAcceptedProposalDetailsResponse> => {
  const response = await axiosInstance.get<EnterpriseAcceptedProposalDetailsResponse>(API_ROUTES.QUOTATIONS.ENTERPRISE_ACCEPTED_REQUEST_DETAILS(proposalId));
  return response.data;
};

export const getEnterpriseAcceptedProposalQuotationDetails = async (proposalId: string): Promise<EnterpriseAcceptedProposalQuotationDetailsResponse> => {
  const response = await axiosInstance.get<EnterpriseAcceptedProposalQuotationDetailsResponse>(API_ROUTES.QUOTATIONS.ENTERPRISE_ACCEPTED_REQUEST_QUOTATION(proposalId));
  return response.data;
};

export const requestProposalCompletion = async (proposalId: string): Promise<void> => {
  await axiosInstance.post(API_ROUTES.QUOTATIONS.ENTERPRISE_REQUEST_COMPLETION(proposalId));
};
