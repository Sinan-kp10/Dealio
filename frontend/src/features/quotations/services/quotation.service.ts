import axiosInstance from "../../../app/lib/axios";
import { API_ROUTES } from "../../../constants/api-routes.constants";
import type { CustomerReceivedProposalsResponse, ReceivedProposalDetailsResponse, GetReceivedProposalsParams, CompareProposalsResponse } from "../types/customer-received-proposal.types";
import type { QuotationDetailsResponse } from "../types/quotation-details";
import type {CreateQuotationRequestPayload,CreateQuotationResponse,QuotationListParams,QuotationListResponse,} from "../types/quotation.types";

export const createQuotationRequest = async (payload: CreateQuotationRequestPayload): Promise<CreateQuotationResponse> => {
    const response = await axiosInstance.post<CreateQuotationResponse>(API_ROUTES.QUOTATIONS.CUSTOMER_ROOT, payload);
    return response.data;
};

export const getCustomerQuotations = async (params?: QuotationListParams): Promise<QuotationListResponse> => {
    const response = await axiosInstance.get<QuotationListResponse>(API_ROUTES.QUOTATIONS.CUSTOMER_ROOT, { params });
    return response.data;
};

export const getCustomerQuotationDetails = async (id: string): Promise<QuotationDetailsResponse> => {
    const response = await axiosInstance.get<QuotationDetailsResponse>(API_ROUTES.QUOTATIONS.CUSTOMER_BY_ID(id));
    return response.data;
};

export const cancelCustomerQuotation = async (id: string): Promise<void> => {
    await axiosInstance.patch<void>(API_ROUTES.QUOTATIONS.CUSTOMER_BY_ID(id));
};


export const getCustomerReceivedProposals = async (quotationId: string,params?: GetReceivedProposalsParams): Promise<CustomerReceivedProposalsResponse> => {
    const response = await axiosInstance.get<CustomerReceivedProposalsResponse>(API_ROUTES.QUOTATIONS.CUSTOMER_PROPOSALS(quotationId), { params });
    return response.data;
};

export const getReceivedProposalDetails = async (quotationId: string, proposalId: string): Promise<ReceivedProposalDetailsResponse> => {
    const response = await axiosInstance.get<ReceivedProposalDetailsResponse>(API_ROUTES.QUOTATIONS.CUSTOMER_PROPOSAL_BY_ID(quotationId, proposalId));
    return response.data;
};

export const acceptReceivedProposal = async (quotationId: string, proposalId: string): Promise<void> => {
    await axiosInstance.patch<void>(API_ROUTES.QUOTATIONS.CUSTOMER_PROPOSAL_ACCEPT(quotationId, proposalId));
};

export const respondToQuotationCompletion = async (quotationId: string,payload: { action: "ACCEPT" | "REJECT"; reason?: string }): Promise<void> => {
    await axiosInstance.post<void>(API_ROUTES.QUOTATIONS.CUSTOMER_RESPOND_COMPLETION(quotationId), payload);
};

export const compareCustomerProposals = async (quotationId: string): Promise<CompareProposalsResponse> => {
    const response = await axiosInstance.post<CompareProposalsResponse>(API_ROUTES.QUOTATIONS.CUSTOMER_COMPARE_PROPOSALS(quotationId),undefined,{timeout: 60000});
    return response.data;
};