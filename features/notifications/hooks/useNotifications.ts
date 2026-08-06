import { useState } from "react";
import { NotificationItemData } from "../types";

const INITIAL_NOTIFICATIONS: NotificationItemData[] = [
  {
    id: "1",
    title: "Booking Confirmed",
    message: "Your appointment at Broadway Beauty Bar is confirmed for Oct 22 at 10:00 AM.",
    time: "2h ago",
    type: "booking",
    isUnread: true,
    category: "Today"
  },
  {
    id: "2",
    title: "Special Offer!",
    message: "Get 20% off on your next facial treatment with code GLOW20.",
    time: "5h ago",
    type: "promo",
    isUnread: true,
    category: "Today"
  },
  {
    id: "3",
    title: "Review your visit",
    message: "How was your experience at Luna Hair Studio? Let us know!",
    time: "1d ago",
    type: "system",
    isUnread: false,
    category: "Yesterday"
  },
  {
    id: "4",
    title: "Payment Successful",
    message: "Payment of $150.00 for your last booking was successful.",
    time: "2d ago",
    type: "system",
    isUnread: false,
    category: "Earlier"
  }
];

export const useNotifications = () => {
  const [notifications, setNotifications] = useState<NotificationItemData[]>(INITIAL_NOTIFICATIONS);

  const markAsRead = (id: string) => {
    setNotifications(prev => prev.map(n => n.id === id ? { ...n, isUnread: false } : n));
  };

  const clearAll = () => {
    setNotifications([]);
  };

  return {
    notifications,
    markAsRead,
    clearAll,
  };
};
