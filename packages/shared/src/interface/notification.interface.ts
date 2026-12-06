const NotificationTypeEnum = {
  Reminder: 'Reminder',
  System: 'System',
} as const;
export type NotificationType = (typeof NotificationTypeEnum)[keyof typeof NotificationTypeEnum];

export interface NotificationDto {
  id: string;
  title: string;
  message: string;
  isRead: boolean;
  type: NotificationType;
  dateTime: string;
}

export interface ShouldNotificationDto {
  shouldNotification: boolean;
}
