export const BACKEND_ROUTES = {
  AI: {
    CHAT: "/chat",
    MESSAGES: "/messages",
  },
  
  AUTH: {
    REGISTER_CUSTOMER: "/register/customer",
    REGISTER_ENTERPRISE: "/register/enterprise",
    VERIFY_CUSTOMER_OTP: "/customer/verify-email-otp",
    VERIFY_ENTERPRISE_OTP: "/enterprise/verify-email-otp",
    RESEND_EMAIL_OTP: "/resend-email-otp",
    LOGIN: "/login",
    REFRESH: "/refresh",
    LOGOUT: "/logout",
    ME: "/me",
    FORGOT_PASSWORD: "/forgot-password",
    VERIFY_PASSWORD_RESET_OTP: "/verify-password-reset-otp",
    RESET_PASSWORD: "/reset-password",
    CHANGE_PASSWORD: "/change-password",
    REQUEST_EMAIL_CHANGE: "/request-email-change",
    VERIFY_EMAIL_CHANGE: "/verify-email-change",
    RESEND_EMAIL_CHANGE_OTP: "/resend-email-change-otp",
    REQUEST_PHONE_OTP: "/request-phone-otp",
    VERIFY_PHONE_OTP: "/verify-phone-otp",
    RESEND_PHONE_OTP: "/resend-phone-otp",
  },

  CATEGORY_MANAGEMENT: {
    ACTIVE_CATEGORIES: "/categories/active",
    CATEGORIES: "/categories",
    CATEGORY_BY_ID: "/categories/:id",
    SUBCATEGORIES: "/subcategories",
    SUBCATEGORY_BY_ID: "/subcategories/:id",
  },

  CHAT: {
    ROOT: "/",
    MESSAGES: "/:chatId/messages",
  },
  
  DASHBOARD: {
    ROOT: "/",
  },

  NOTIFICATION: {
    UNREAD_COUNT: "/unread-count",
    ROOT: "/",
    READ_ALL: "/read-all",
    MARK_READ: "/:notificationId/read",
  },
  
  PLATFORM_SETTINGS: {
    MAINTENANCE_STATUS: "/maintenance/status",
    COMMISSION_RATE: "/platform-settings/commission-rate",
    ADMIN_SETTINGS: "/admin/settings",
  },

  PAYMENT: {
    ROOT: "/",
    EXPORT_PDF: "/export-pdf",
    EXPORT_EXCEL: "/export-excel",
    DETAILS: "/:paymentId",
    RECORD_PAYOUT: "/:paymentId/record-payout",
    FINANCIAL_OVERVIEW: "/financial-overview",
    FINANCIAL_OVERVIEW_EXPORT_PDF: "/financial-overview/export-pdf",
    CHECKOUT: "/checkout/:quotationId",
    VERIFY: "/verify",
    FAIL: "/fail",
    RECEIPT: "/:paymentId/receipt",
  },
  
  PROFILE: {
    PROFILE: "/profile",
    KYC: "/kyc",
    BANK_RECORD: "/bank-record",
    PICTURE: "/picture",
    PENDING: "/pending",
    APPROVAL_DETAILS: "/:enterpriseId/approval-details",
    VERIFY_KYC: "/:enterpriseId/kyc/verify",
    REJECT_KYC: "/:enterpriseId/kyc/reject",
    VERIFY_BANK: "/:enterpriseId/bank/verify",
    REJECT_BANK: "/:enterpriseId/bank/reject",
  },

  QUOTATION_MANAGEMENT: {
    ROOT: "/",
    RECENT: "/recent",
    BY_ID: "/:quotationId",
    PROPOSALS: "/:quotationId/proposals",
    PROPOSAL_BY_ID: "/:quotationId/proposals/:proposalId",
    PROPOSAL_ACCEPT: "/:quotationId/proposals/:proposalId/accept",
    RESPOND_COMPLETION: "/:quotationId/respond-completion",
    COMPARE_PROPOSALS: "/:quotationId/proposals/compare",
    ACCEPTED_REQUESTS: "/accepted-requests",
    ACCEPTED_REQUEST_BY_ID: "/accepted-requests/:proposalId",
    ACCEPTED_REQUEST_QUOTATION_DETAILS: "/accepted-requests/:proposalId/quotation-details",
    ACCEPTED_REQUEST_COMPLETION: "/accepted-requests/:proposalId/request-completion",
    NOT_INTERESTED: "/:quotationId/not-interested",
    PROPOSAL_WITHDRAW: "/proposals/:proposalId/withdraw",
  },
  
  USER_MANAGEMENT: {
    CUSTOMERS: "/customers",
    CUSTOMER_DETAILS: "/customers/:customerId/details",
    CUSTOMER_SUSPEND: "/customers/:accountId/suspend",
    CUSTOMER_REACTIVATE: "/customers/:accountId/reactivate",
    ENTERPRISES: "/enterprises",
    ENTERPRISE_DETAILS: "/enterprises/:enterpriseId/details",
    ENTERPRISE_SUSPEND: "/enterprises/:accountId/suspend",
    ENTERPRISE_REACTIVATE: "/enterprises/:accountId/reactivate",
  },
} as const;
