export interface NotificationEntity {
  id: string;
  type: string;
  title: string;
  message: string;
  isRead: boolean;
  createdAt: Date;
}

export interface CreateNotificationData {
  userId: string;
  type: string;
  title: string;
  message: string;
}

export interface NotificationFiltersData {
  userId: string;
  isRead?: boolean;
  cursor?: string;
  limit: number;
}

export interface PaginatedNotificationsEntity {
  items: NotificationEntity[];
  nextCursor: string | null;
  hasMore: boolean;
}
