import axiosInstance from "../../../app/lib/axios";
import type { ApiResponse } from "../../../types/notification.types";
import type { CheckoutSummary } from "../types/payment.types";

export const getCheckoutSummary = async (quotationId: string): Promise<CheckoutSummary> => {
    const response = await axiosInstance.get<ApiResponse<CheckoutSummary>>(
        `/customer/payments/checkout/${quotationId}`
    );
    return response.data.data;
};
