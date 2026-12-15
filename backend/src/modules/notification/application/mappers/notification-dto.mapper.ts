import type {
  NotificationEntity,
  PaginatedNotificationsEntity,
} from "../../domain/entities/notification.entity.js";
import type {
  NotificationDto,
  PaginatedNotificationsDto,
} from "../dto/notification.dto.js";

export class NotificationDtoMapper {
  static toDto(entity: NotificationEntity): NotificationDto {
    return {
      id: entity.id,
      type: entity.type as NotificationDto["type"],
      title: entity.title,
      message: entity.message,
      isRead: entity.isRead,
      createdAt: entity.createdAt,
    };
  }

  static toPaginatedDto(entity: PaginatedNotificationsEntity): PaginatedNotificationsDto {
    return {
      items: entity.items.map(NotificationDtoMapper.toDto),
      nextCursor: entity.nextCursor,
      hasMore: entity.hasMore,
    };
  }
}
