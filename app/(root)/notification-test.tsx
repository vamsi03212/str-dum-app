/**
 * @screen NotificationTestScreen
 * @description Developer testing screen for push & local notifications.
 * Remove or hide this screen in production.
 *
 * HOW TO ACCESS: Add a button somewhere in your app that navigates to
 * "/notification-test", or temporarily replace your home screen route.
 */

import React, { useState } from "react";
import {
  View,
  ScrollView,
  TouchableOpacity,
  Alert,
  Platform,
} from "react-native";
import { useRouter } from "expo-router";
import { moderateScale } from "react-native-size-matters";
import {
  Bell,
  Calendar,
  Tag,
  CreditCard,
  MessageCircle,
  Trash2,
  CheckCheck,
  Copy,
  AlertCircle,
} from "lucide-react-native";

import ScreenHeader from "@/common/components/ScreenHeader";
import Typography from "@/common/components/Typography";
import { NotificationService } from "@/services/notifications";
import type { NotificationChannel } from "@/services/notifications";
import { useNotificationStore } from "@/features/notifications/hooks/useNotificationStore";

// ─── Test Notification Presets ────────────────────────────────────────────────
const TEST_NOTIFICATIONS: Array<{
  label: string;
  icon: React.ReactNode;
  title: string;
  body: string;
  type: NotificationChannel;
  route?: string;
}> = [
  {
    label: "Booking Confirmed",
    icon: <Calendar size={18} color="#BBAEA5" strokeWidth={2} />,
    title: "Booking Confirmed ✅",
    body: "Your appointment at Broadway Beauty Bar is confirmed for tomorrow at 10:00 AM.",
    type: "booking",
    route: "/notifications",
  },
  {
    label: "Promo / Offer",
    icon: <Tag size={18} color="#BBAEA5" strokeWidth={2} />,
    title: "Special Offer 🎉",
    body: "Get 20% off on your next facial treatment. Use code GLOW20 at checkout.",
    type: "promo",
  },
  {
    label: "Payment Success",
    icon: <CreditCard size={18} color="#BBAEA5" strokeWidth={2} />,
    title: "Payment Successful 💳",
    body: "Payment of ₹1,500.00 for your last booking was processed successfully.",
    type: "payment",
    route: "/notifications",
  },
  {
    label: "New Message",
    icon: <MessageCircle size={18} color="#BBAEA5" strokeWidth={2} />,
    title: "New Message 💬",
    body: "Your stylist sent you a message: 'I'll be ready 10 minutes early!'",
    type: "chat",
    route: "/notifications",
  },
  {
    label: "Reminder",
    icon: <Bell size={18} color="#BBAEA5" strokeWidth={2} />,
    title: "Appointment Reminder ⏰",
    body: "Your appointment is in 1 hour. Don't forget!",
    type: "reminder",
    route: "/notifications",
  },
];

// ─── Reusable Test Button ─────────────────────────────────────────────────────
const TestButton: React.FC<{
  label: string;
  icon: React.ReactNode;
  onPress: () => void;
  variant?: "primary" | "secondary" | "danger";
}> = ({ label, icon, onPress, variant = "primary" }) => {
  const bgColor =
    variant === "danger"
      ? "#FEE2E2"
      : variant === "secondary"
      ? "#F7F4F2"
      : "#FFFFFF";
  const borderColor =
    variant === "danger"
      ? "#FECACA"
      : variant === "secondary"
      ? "#E5E5E5"
      : "#BBAEA5";
  const textColor = variant === "danger" ? "#DC2626" : "#2D2D2D";

  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.75}
      style={{
        flexDirection: "row",
        alignItems: "center",
        backgroundColor: bgColor,
        borderWidth: 1,
        borderColor: borderColor,
        borderRadius: 16,
        paddingHorizontal: moderateScale(16),
        paddingVertical: moderateScale(14),
        marginBottom: moderateScale(10),
      }}
    >
      <View
        style={{
          width: 38,
          height: 38,
          borderRadius: 19,
          backgroundColor: "#F7F4F2",
          alignItems: "center",
          justifyContent: "center",
          borderWidth: 1,
          borderColor: "#ECE7E1",
          marginRight: 12,
        }}
      >
        {icon}
      </View>
      <Typography variant="medium" size={14} color={textColor}>
        {label}
      </Typography>
    </TouchableOpacity>
  );
};

// ─── Screen ───────────────────────────────────────────────────────────────────
const NotificationTestScreen: React.FC = () => {
  const router = useRouter();
  const { pushToken, permissionStatus, notifications, clearAll, markAllAsRead } =
    useNotificationStore();
  const [lastScheduledId, setLastScheduledId] = useState<string | null>(null);

  const handleSend = async (index: number) => {
    const preset = TEST_NOTIFICATIONS[index];
    try {
      const id = await NotificationService.scheduleLocal({
        title: preset.title,
        body: preset.body,
        payload: { type: preset.type, route: preset.route },
        delaySeconds: 2,
      });
      setLastScheduledId(id);
      Alert.alert(
        "✅ Notification Scheduled",
        `"${preset.title}" will appear in 2 seconds.\nID: ${id}`,
        [{ text: "OK" }]
      );
    } catch (e: unknown) {
      const msg = e instanceof Error ? e.message : "Unknown error";
      Alert.alert("❌ Failed", msg);
    }
  };

  const handleCancelLast = async () => {
    if (!lastScheduledId) {
      Alert.alert("Nothing to cancel", "No notification was scheduled yet.");
      return;
    }
    await NotificationService.cancelLocal(lastScheduledId);
    setLastScheduledId(null);
    Alert.alert("Cancelled", "Last scheduled notification cancelled.");
  };

  const handleCancelAll = async () => {
    await NotificationService.cancelAll();
    Alert.alert("Done", "All pending notifications cancelled.");
  };

  const handleClearBadge = async () => {
    await NotificationService.clearBadge();
    Alert.alert("Done", "Badge count cleared.");
  };

  const handleGetPending = async () => {
    const pending = await NotificationService.getPending();
    Alert.alert(
      "Pending Notifications",
      pending.length === 0
        ? "No pending notifications."
        : pending
            .map(
              (n, i) =>
                `${i + 1}. ${n.content.title}\n   ID: ${n.identifier}`
            )
            .join("\n\n")
    );
  };

  return (
    <View style={{ flex: 1, backgroundColor: "#F7F4F2" }}>
      <ScreenHeader
        title="Notification Tester"
        onBack={() => router.back()}
      />

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          paddingHorizontal: moderateScale(20),
          paddingBottom: moderateScale(40),
        }}
      >
        {/* ── Status Card ─────────────────────────────────────────────────── */}
        <View
          style={{
            backgroundColor: "#FFFFFF",
            borderRadius: 16,
            borderWidth: 1,
            borderColor: "#E5E5E5",
            padding: moderateScale(16),
            marginTop: moderateScale(20),
            marginBottom: moderateScale(24),
          }}
        >
          <Typography variant="semibold" size={15} color="#2D2D2D">
            Status
          </Typography>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 10,
            }}
          >
            <Typography size={13} color="#6B6B6B">
              Permission
            </Typography>
            <Typography
              variant="semibold"
              size={13}
              color={
                permissionStatus === "granted"
                  ? "#16A34A"
                  : permissionStatus === "denied"
                  ? "#DC2626"
                  : "#CA8A04"
              }
            >
              {permissionStatus.toUpperCase()}
            </Typography>
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 6,
            }}
          >
            <Typography size={13} color="#6B6B6B">
              Platform
            </Typography>
            <Typography variant="semibold" size={13} color="#2D2D2D">
              {Platform.OS.toUpperCase()}
            </Typography>
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 6,
            }}
          >
            <Typography size={13} color="#6B6B6B">
              Push Token
            </Typography>
            <Typography
              variant="semibold"
              size={12}
              color={pushToken ? "#BBAEA5" : "#DC2626"}
            >
              {pushToken
                ? pushToken.slice(0, 24) + "…"
                : "No token (use device)"}
            </Typography>
          </View>

          <View
            style={{
              flexDirection: "row",
              justifyContent: "space-between",
              marginTop: 6,
            }}
          >
            <Typography size={13} color="#6B6B6B">
              In-app Notifications
            </Typography>
            <Typography variant="semibold" size={13} color="#2D2D2D">
              {notifications.length}
            </Typography>
          </View>
        </View>

        {/* ── Fire Test Notifications ──────────────────────────────────────── */}
        <Typography
          variant="semibold"
          size={13}
          color="#6B6B6B"
          className="mb-3"
        >
          FIRE LOCAL NOTIFICATION (2s delay)
        </Typography>

        {TEST_NOTIFICATIONS.map((preset, i) => (
          <TestButton
            key={preset.type + i}
            label={preset.label}
            icon={preset.icon}
            onPress={() => handleSend(i)}
          />
        ))}

        {/* ── Utility Actions ──────────────────────────────────────────────── */}
        <Typography
          variant="semibold"
          size={13}
          color="#6B6B6B"
          className="mb-3 mt-4"
        >
          UTILITY ACTIONS
        </Typography>

        <TestButton
          label="Get Pending Notifications"
          icon={<Copy size={18} color="#BBAEA5" strokeWidth={2} />}
          onPress={handleGetPending}
          variant="secondary"
        />
        <TestButton
          label="Mark All In-app As Read"
          icon={<CheckCheck size={18} color="#BBAEA5" strokeWidth={2} />}
          onPress={markAllAsRead}
          variant="secondary"
        />
        <TestButton
          label="Clear App Badge"
          icon={<AlertCircle size={18} color="#BBAEA5" strokeWidth={2} />}
          onPress={handleClearBadge}
          variant="secondary"
        />
        <TestButton
          label="Cancel Last Scheduled"
          icon={<Trash2 size={18} color="#DC2626" strokeWidth={2} />}
          onPress={handleCancelLast}
          variant="danger"
        />
        <TestButton
          label="Cancel ALL Pending"
          icon={<Trash2 size={18} color="#DC2626" strokeWidth={2} />}
          onPress={handleCancelAll}
          variant="danger"
        />
        <TestButton
          label="Clear In-app List"
          icon={<Trash2 size={18} color="#DC2626" strokeWidth={2} />}
          onPress={clearAll}
          variant="danger"
        />
      </ScrollView>
    </View>
  );
};

export default NotificationTestScreen;
