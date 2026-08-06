export type NotificationType =
  | "booking"
  | "promo"
  | "system"
  | "reminder"
  | "payment"
  | "chat";

export interface NotificationItemData {
  id: string;
  title: string;
  message: string;
  time: string;
  type: NotificationType;
  isUnread: boolean;
  category: string;
}
