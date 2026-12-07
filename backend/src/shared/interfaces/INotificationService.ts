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
    | "PAYOUT_RELEASED";

export interface SendNotification {
    userId: string;
    type: NotificationType;
    title: string;
    message: string;
}

export interface INotificationService {
    send(data: SendNotification): Promise<void>;
}