import { IBaseRepository } from "../../../../shared/domian/base.repository.js";
import type {
  CreateNotificationData,
  NotificationEntity,
  NotificationFiltersData,
  PaginatedNotificationsEntity,
} from "../entities/notification.entity.js";

export interface INotificationRepository extends IBaseRepository<NotificationEntity> {
  createNotification(data: CreateNotificationData): Promise<NotificationEntity>;
  getNotifications(filters: NotificationFiltersData): Promise<PaginatedNotificationsEntity>;
  getUnreadCount(userId: string): Promise<number>;
  markAsRead(notificationId: string, userId: string): Promise<void>;
  markAllAsRead(userId: string): Promise<void>;
}
