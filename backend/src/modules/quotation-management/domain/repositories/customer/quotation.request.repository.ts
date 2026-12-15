import { IBaseRepository } from "../../../../../shared/domian/base.repository";
import type {
  CreateQuotationRequestData,
  PaginatedQuotationEntity,
  QuotationListFiltersData,
  QuotationRequestDetailsEntity,
  QuotationRequestListItemEntity,
  QuotationRequestStatus,
} from "../../entities/customer/customer-quotation-request.entity";

export interface IQuotationRequestRepository
  extends IBaseRepository<{ id: string; status: QuotationRequestStatus } | null> {
  createQuatationRequest(data: CreateQuotationRequestData, quotationCode: string): Promise<string[]>;
  findQuotationRequests(userId: string, filter: QuotationListFiltersData): Promise<PaginatedQuotationEntity>;
  findQuotationRequestDetails(quoationId: string): Promise<QuotationRequestDetailsEntity | null>;
  cancelQuotationRequest(quoationId: string): Promise<void>;
  recentQuotationRequests(userId: string): Promise<QuotationRequestListItemEntity[]>;
  acceptCompletion(quotationId: string, proposalId: string): Promise<void>;
  rejectCompletion(proposalId: string, reason?: string): Promise<void>;
}
