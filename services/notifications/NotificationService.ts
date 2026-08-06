/**
 * @module NotificationService
 * @description Reusable, standalone push + local notification service for Expo apps.
 *
 * ─── HOW TO REUSE IN ANOTHER APP ────────────────────────────────────────────
 * 1. Copy the entire `services/notifications/` folder into your new project.
 * 2. Install deps:  npx expo install expo-notifications expo-device expo-constants
 * 3. Add the plugin to app.json:
 *      "plugins": ["expo-notifications"]
 * 4. Wrap your root component with <NotificationProvider /> (or call
 *    NotificationService.setup() manually in your root layout).
 * ─────────────────────────────────────────────────────────────────────────────
 *
 * ─── DEPENDENCIES ────────────────────────────────────────────────────────────
 *   expo-notifications   ~0.30.x  (comes with SDK 54)
 *   expo-device          ~7.0.x   (comes with SDK 54)
 *   expo-constants       ~18.0.x  (already in project)
 * ─────────────────────────────────────────────────────────────────────────────
 */

import * as Notifications from "expo-notifications";
import * as Device from "expo-device";
import Constants from "expo-constants";
import { Platform } from "react-native";
import type {
  NotificationServiceConfig,
  PushPermissionResult,
  LocalNotificationRequest,
  NotificationPayload,
} from "./types";

// ─── Default Handler ──────────────────────────────────────────────────────────
// Controls how a notification is shown when the app is FOREGROUND.
Notifications.setNotificationHandler({
  handleNotification: async () => ({
    shouldShowAlert: true,
    shouldPlaySound: true,
    shouldSetBadge: true,
    shouldShowBanner: true,
    shouldShowList: true,
  }),
});

// ─── Android Channel Setup ────────────────────────────────────────────────────
async function setupAndroidChannel(
  channelId: string,
  channelName: string
): Promise<void> {
  if (Platform.OS === "android") {
    await Notifications.setNotificationChannelAsync(channelId, {
      name: channelName,
      importance: Notifications.AndroidImportance.MAX,
      vibrationPattern: [0, 250, 250, 250],
      lightColor: "#BBAEA5",
      sound: "default",
      enableVibrate: true,
      showBadge: true,
    });
  }
}

// ─── Core Service Object ──────────────────────────────────────────────────────
export const NotificationService = {
  /**
   * One-time setup — call this in your root layout useEffect.
   * Sets up Android channels and configures the foreground handler.
   */
  async setup(config: NotificationServiceConfig = {}): Promise<void> {
    const channelId = config.androidChannelId ?? "default";
    const channelName = config.androidChannelName ?? "General Notifications";
    await setupAndroidChannel(channelId, channelName);
  },

  /**
   * Requests push notification permission and returns the Expo Push Token.
   * Works only on a PHYSICAL device (tokens are not generated on simulators).
   *
   * @returns PushPermissionResult
   */
  async requestPermissionAndGetToken(
    config: NotificationServiceConfig = {}
  ): Promise<PushPermissionResult> {
    // Expo push tokens only work on real devices
    if (!Device.isDevice) {
      return {
        granted: false,
        token: null,
        error: "Push notifications are not supported on simulators/emulators.",
      };
    }

    // Check existing permission status
    const { status: existingStatus } =
      await Notifications.getPermissionsAsync();

    let finalStatus = existingStatus;

    // Request if not already granted
    if (existingStatus !== "granted") {
      const { status } = await Notifications.requestPermissionsAsync();
      finalStatus = status;
    }

    if (finalStatus !== "granted") {
      return {
        granted: false,
        token: null,
        error: "Notification permission was denied by the user.",
      };
    }

    // Fetch Expo Push Token
    try {
      const projectId =
        config.projectId ??
        Constants.expoConfig?.extra?.eas?.projectId ??
        Constants.easConfig?.projectId;

      const tokenData = await Notifications.getExpoPushTokenAsync(
        projectId ? { projectId } : {}
      );

      return {
        granted: true,
        token: tokenData.data,
        error: null,
      };
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to fetch push token.";
      return {
        granted: true,
        token: null,
        error: message,
      };
    }
  },

  /**
   * Schedule a local notification (for testing without a backend).
   * Fires after `delaySeconds` (default: 1 second).
   *
   * @example
   * await NotificationService.scheduleLocal({
   *   title: "Booking Confirmed!",
   *   body: "Your appointment at 10 AM is confirmed.",
   *   payload: { type: "booking", route: "/booking-details" },
   * });
   */
  async scheduleLocal(request: LocalNotificationRequest): Promise<string> {
    const id = await Notifications.scheduleNotificationAsync({
      content: {
        title: request.title,
        body: request.body,
        data: (request.payload as unknown as Record<string, unknown>) ?? {},
        sound: "default",
        badge: 1,
      },
      trigger: {
        type: Notifications.SchedulableTriggerInputTypes.TIME_INTERVAL,
        seconds: request.delaySeconds ?? 1,
        repeats: false,
      },
    });
    return id;
  },

  /**
   * Cancel a scheduled local notification by its ID.
   */
  async cancelLocal(notificationId: string): Promise<void> {
    await Notifications.cancelScheduledNotificationAsync(notificationId);
  },

  /**
   * Cancel ALL pending scheduled notifications.
   */
  async cancelAll(): Promise<void> {
    await Notifications.cancelAllScheduledNotificationsAsync();
  },

  /**
   * Clear the app badge count.
   */
  async clearBadge(): Promise<void> {
    await Notifications.setBadgeCountAsync(0);
  },

  /**
   * Get the list of all currently pending (scheduled) notifications.
   */
  async getPending(): Promise<Notifications.NotificationRequest[]> {
    return Notifications.getAllScheduledNotificationsAsync();
  },

  /**
   * Add a listener for notifications received while the app is FOREGROUND.
   * Returns an unsubscribe function — call it in your useEffect cleanup.
   *
   * @example
   * const unsub = NotificationService.onForeground((n) => console.log(n));
   * return () => unsub();
   */
  onForeground(
    handler: (notification: Notifications.Notification) => void
  ): () => void {
    const sub = Notifications.addNotificationReceivedListener(handler);
    return () => sub.remove();
  },

  /**
   * Add a listener for when user TAPS a notification (foreground or background).
   * Returns an unsubscribe function.
   *
   * @example
   * const unsub = NotificationService.onResponse((response) => {
   *   const payload = response.notification.request.content.data as NotificationPayload;
   *   router.push(payload.route);
   * });
   */
  onResponse(
    handler: (response: Notifications.NotificationResponse) => void
  ): () => void {
    const sub = Notifications.addNotificationResponseReceivedListener(handler);
    return () => sub.remove();
  },

  /**
   * Get the last notification response — useful for handling a cold-start
   * where the app was launched by tapping a notification.
   */
  async getLastResponse(): Promise<Notifications.NotificationResponse | null> {
    return Notifications.getLastNotificationResponseAsync();
  },

  /**
   * Sync the push token with the backend.
   * Only calls the API if the user is authenticated and token is provided.
   */
  async syncTokenWithBackend(token: string, API: any): Promise<boolean> {
    try {
      if (!token) return false;
      console.log("[NotificationService] Syncing token with backend:", token);
      const response = await API.patch("/users/push-token", { token });
      console.log("[NotificationService] Sync success:", response.data);
      return true;
    } catch (error) {
      console.error("[NotificationService] Sync error:", error);
      return false;
    }
  }
};

export default NotificationService;
