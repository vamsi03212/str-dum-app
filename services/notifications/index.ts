/**
 * @module NotificationService
 * @description Barrel export for the standalone notifications service.
 * Import from here in your app: import { NotificationService } from "@/services/notifications"
 */

export { NotificationService, default } from "./NotificationService";
export type {
  NotificationChannel,
  NotificationPayload,
  PushPermissionResult,
  LocalNotificationRequest,
  NotificationServiceConfig,
} from "./types";
