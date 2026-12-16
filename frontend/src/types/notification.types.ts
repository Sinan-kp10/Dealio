export type NotificationType =
  | "KYC_VERIFIED"
  | "KYC_REJECTED"
  | "BANK_DETAILS_VERIFIED"
  | "BANK_DETAILS_REJECTED"
  | "QUOTATION_RECEIVED"
  | "NEW_PROPOSAL_RECEIVED"
  | "PROPOSAL_ACCEPTED"
  | "PAYMENT_RECEIVED"
  | "COMMISSION_RATE_UPDATED"
  | "COMPLETION_REQUESTED"
  | "DEAL_COMPLETED"
  | "COMPLETION_REJECTED"
  | "PAYOUT_RELEASED"

export interface NotificationItem {
  id: string;
  type: NotificationType;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: string;
}

export interface GetNotificationsParams {
  isRead?: boolean;
  cursor?: string;
  limit?: number;
}

export interface PaginatedNotificationsResponse {
  items: NotificationItem[];
  nextCursor: string | null;
  hasMore: boolean;
}

export interface UnreadCountResponse {
  count: number;
}

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}
