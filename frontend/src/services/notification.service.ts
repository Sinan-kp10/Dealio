import axiosInstance from "../app/lib/axios";
import { API_ROUTES } from "../constants/api-routes.constants";
import type {
  ApiResponse,
  GetNotificationsParams,
  PaginatedNotificationsResponse,
  UnreadCountResponse,
} from "../types/notification.types";

export const getUnreadCount = async (): Promise<number> => {
  const response = await axiosInstance.get<ApiResponse<UnreadCountResponse>>(API_ROUTES.NOTIFICATIONS.UNREAD_COUNT);
  return response.data.data.count;
};

export const getNotifications = async (params?: GetNotificationsParams): Promise<PaginatedNotificationsResponse> => {
  const response = await axiosInstance.get<ApiResponse<PaginatedNotificationsResponse>>(API_ROUTES.NOTIFICATIONS.ROOT, {params});
  return response.data.data;
};

export const markNotificationAsRead = async (notificationId: string): Promise<void> => {
  await axiosInstance.patch(API_ROUTES.NOTIFICATIONS.MARK_READ(notificationId));
};

export const markAllNotificationsAsRead = async (): Promise<void> => {
  await axiosInstance.patch(API_ROUTES.NOTIFICATIONS.READ_ALL);
};
