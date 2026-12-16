import { Prisma } from "../../../../../generated/prisma/client";
import type { NotificationEntity } from "../../domain/entities/notification.entity";

export const notificationSelect = {
    id: true,
    type: true,
    title: true,
    message: true,
    is_read: true,
    created_at: true,
} satisfies Prisma.notificationsSelect;

export type NotificationRecord = Prisma.notificationsGetPayload<{select: typeof notificationSelect}>

export class NotificationMapper {
    static toEntity(notification: NotificationRecord): NotificationEntity {
        return {
            id: notification.id,
            type: notification.type,
            title: notification.title,
            message: notification.message,
            isRead: notification.is_read,
            createdAt: notification.created_at,
        };
    }
}
