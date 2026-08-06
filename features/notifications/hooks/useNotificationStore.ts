/**
 * @module useNotificationStore
 * @description Zustand store for in-app notification state.
 * Manages the list of in-app notifications, push token, and permission status.
 */

import { create } from "zustand";
import { NotificationItemData } from "../types";

interface NotificationState {
  /** Expo Push Token (null if not yet fetched or permission denied) */
  pushToken: string | null;
  /** Permission status */
  permissionStatus: "unknown" | "granted" | "denied";
  /** In-app notification list */
  notifications: NotificationItemData[];

  // Actions
  setToken: (token: string) => void;
  setPermissionStatus: (status: "unknown" | "granted" | "denied") => void;
  addInAppNotification: (item: NotificationItemData) => void;
  fetchNotifications: (API: any) => Promise<void>;
  markAsRead: (id: string, API?: any) => Promise<void>;
  markAllAsRead: (API?: any) => Promise<void>;
  clearAll: () => void;
  removeById: (id: string) => void;
}

// ─── Helper: Map Backend Notification to Frontend Type ────────────────────────
const mapToNotificationData = (item: any): NotificationItemData => {
  const date = new Date(item.createdAt);
  const now = new Date();
  const diffHours = Math.abs(now.getTime() - date.getTime()) / 36e5;

  let category = "Earlier";
  if (date.toDateString() === now.toDateString()) {
    category = "Today";
  } else {
    const yesterday = new Date();
    yesterday.setDate(now.getDate() - 1);
    if (date.toDateString() === yesterday.toDateString()) {
      category = "Yesterday";
    }
  }

  let timeText = "Just now";
  if (diffHours >= 24) {
    timeText = `${Math.floor(diffHours / 24)}d ago`;
  } else if (diffHours >= 1) {
    timeText = `${Math.floor(diffHours)}h ago`;
  } else if (diffHours * 60 >= 1) {
    timeText = `${Math.floor(diffHours * 60)}m ago`;
  }

  return {
    id: item.id,
    title: item.title,
    message: item.message,
    time: timeText,
    type: item.type.toLowerCase().includes("booking") ? "booking" : "system",
    isUnread: !item.isRead,
    category,
  };
};

export const useNotificationStore = create<NotificationState>((set, get) => ({
  pushToken: null,
  permissionStatus: "unknown",
  notifications: [],

  setToken: (token) => set({ pushToken: token }),

  setPermissionStatus: (status) => set({ permissionStatus: status }),

  addInAppNotification: (item) =>
    set((state) => ({
      notifications: [item, ...state.notifications],
    })),

  fetchNotifications: async (API) => {
    try {
      const response = await API.get("/notifications");
      if (response.data.success) {
        const mapped = response.data.data.map(mapToNotificationData);
        set({ notifications: mapped });
      }
    } catch (error) {
      console.error("[Notification Store] Fetch error:", error);
    }
  },

  markAsRead: async (id, API) => {
    // Optimistic update
    set((state) => ({
      notifications: state.notifications.map((n) =>
        n.id === id ? { ...n, isUnread: false } : n
      ),
    }));

    if (API) {
      try {
        await API.patch(`/notifications/${id}/read`);
      } catch (error) {
        console.error("[Notification Store] Mark read error:", error);
      }
    }
  },

  markAllAsRead: async (API) => {
    // Optimistic update
    set((state) => ({
      notifications: state.notifications.map((n) => ({
        ...n,
        isUnread: false,
      })),
    }));

    if (API) {
      try {
        await API.patch("/notifications/mark-all-read");
      } catch (error) {
        console.error("[Notification Store] Mark all read error:", error);
      }
    }
  },

  clearAll: () => set({ notifications: [] }),

  removeById: (id) =>
    set((state) => ({
      notifications: state.notifications.filter((n) => n.id !== id),
    })),
}));
