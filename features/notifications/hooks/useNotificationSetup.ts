/**
 * @module useNotificationSetup
 * @description App-level hook that:
 *  1. Calls NotificationService.setup() once on mount.
 *  2. Requests push permission and stores the Expo push token.
 *  3. Handles foreground notification display.
 *  4. Handles notification tap → deep-link navigation.
 *  5. Handles cold-start (app opened via notification tap).
 *
 * Usage: Call `useNotificationSetup()` once in your root _layout.tsx
 */

import { useEffect, useRef } from "react";
import { useRouter } from "expo-router";
import { NotificationService } from "@/services/notifications";
import type { NotificationPayload } from "@/services/notifications";
import type { NotificationType } from "@/features/notifications/types";
import { useNotificationStore } from "@/features/notifications/hooks/useNotificationStore";
// import { useAuthStore } from "@/features/auth/store/useAuthStore";
// import { API } from "@/core/url";

// ─── Type guard: safely extract NotificationPayload from unknown data ─────────
function parsePayload(data: unknown): NotificationPayload | null {
  if (data && typeof data === "object" && "type" in data) {
    return data as NotificationPayload;
  }
  return null;
}

// ─── Map NotificationChannel → NotificationType (they share same values) ──────
function toNotificationType(channel: string): NotificationType {
  const valid: NotificationType[] = [
    "booking", "promo", "system", "reminder", "payment", "chat",
  ];
  return valid.includes(channel as NotificationType)
    ? (channel as NotificationType)
    : "system";
}

export function useNotificationSetup() {
  const router = useRouter();
  const { setToken, setPermissionStatus, addInAppNotification } =
    useNotificationStore();

  // Keep stable refs to avoid stale closures in listeners
  const routerRef = useRef(router);
  routerRef.current = router;

  // Ref to avoid registering duplicate listeners
  const listenersAdded = useRef(false);

  useEffect(() => {
    // ── 1. One-time Android channel setup ──────────────────────────────────
    NotificationService.setup({
      androidChannelId: "stryk-default",
      androidChannelName: "Stryk Notifications",
    });

    // ── 2. Request permission + fetch push token ────────────────────────────
    (async () => {
      const result = await NotificationService.requestPermissionAndGetToken();
      setPermissionStatus(result.granted ? "granted" : "denied");

      if (result.token) {
        console.log("result.token", result.token);

        setToken(result.token);
        console.log("[Stryk Notifications] Push Token:", result.token);
        // TODO: Send token to your backend
        // await api.post("/push-tokens", { token: result.token });
      }

      if (result.error) {
        console.warn("[Stryk Notifications] Token error:", result.error);
      }
    })();

    // ── 3. Cold-start: app opened by tapping a notification ────────────────
    (async () => {
      const lastResponse = await NotificationService.getLastResponse();
      if (lastResponse) {
        const payload = parsePayload(
          lastResponse.notification.request.content.data
        );
        if (payload?.route) {
          // Small delay to ensure router is ready
          setTimeout(() => {
            if (payload.params) {
              routerRef.current.push({
                pathname: payload.route as `/${string}`,
                params: payload.params as any
              });
            } else {
              routerRef.current.push(payload.route as `/${string}`);
            }
          }, 500);
        }
      }
    })();

    if (listenersAdded.current) return;
    listenersAdded.current = true;

    // ── 4. Foreground notification received ────────────────────────────────
    const unsubForeground = NotificationService.onForeground((notification) => {
      const { title, body, data } = notification.request.content;
      const payload = parsePayload(data);

      addInAppNotification({
        id: notification.request.identifier,
        title: title ?? "Notification",
        message: body ?? "",
        type: toNotificationType(payload?.type ?? "system"),
        isUnread: true,
        category: "Today",
        time: "Just now",
      });
    });

    // ── 5. User tapped a notification (foreground or background) ──────────
    const unsubResponse = NotificationService.onResponse((response) => {
      const payload = parsePayload(
        response.notification.request.content.data
      );

      if (payload?.route) {
        if (payload.params) {
          routerRef.current.push({
            pathname: payload.route as `/${string}`,
            params: payload.params as any
          });
        } else {
          routerRef.current.push(payload.route as `/${string}`);
        }
      }

      // Mark notification as read
      const id = response.notification.request.identifier;
      useNotificationStore.getState().markAsRead(id);
    });

    return () => {
      unsubForeground();
      unsubResponse();
    };
  }, []);

  // ── 6. Sync token with backend — commented out for demo build ──────────────
  // const { pushToken } = useNotificationStore();
  // const { isAuthenticated } = useAuthStore();
  // useEffect(() => {
  //   if (isAuthenticated && pushToken) {
  //     NotificationService.syncTokenWithBackend(pushToken, API);
  //     useNotificationStore.getState().fetchNotifications(API);
  //   }
  // }, [isAuthenticated, pushToken]);
}
