/**
 * @module NotificationService/Types
 * @description Standalone notification types.
 * Copy this entire `services/notifications/` folder to any Expo app and it works out-of-the-box.
 */

/** Supported notification channels */
export type NotificationChannel =
  | "booking"
  | "promo"
  | "system"
  | "reminder"
  | "payment"
  | "chat";

/** Payload that can be attached to any notification */
export interface NotificationPayload {
  /** Notification channel / type */
  type: NotificationChannel;
  /** Optional deep-link route (e.g. "/notifications" or "/booking-details") */
  route?: string;
  /** Any extra arbitrary data */
  data?: Record<string, unknown>;
}

/** Result returned after requesting push permission */
export interface PushPermissionResult {
  granted: boolean;
  /** Expo Push Token string (e.g. "ExponentPushToken[xxxx]") */
  token: string | null;
  /** Raw error message if permission was denied or token fetch failed */
  error: string | null;
}

/** A local notification request */
export interface LocalNotificationRequest {
  title: string;
  body: string;
  payload?: NotificationPayload;
  /** Delay in seconds before the notification fires (default: 1) */
  delaySeconds?: number;
}

/** Notification service configuration */
export interface NotificationServiceConfig {
  /** Your Expo project ID from app.json (required for push tokens on managed workflow) */
  projectId?: string;
  /** Android channel id (default: "default") */
  androidChannelId?: string;
  /** Android channel name shown in system settings */
  androidChannelName?: string;
}
