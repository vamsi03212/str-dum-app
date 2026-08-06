import React, { useState } from 'react';
import { View } from 'react-native';
import { Image } from 'expo-image';
import IconButton from '@/common/components/IconButton';
import { useNavigation, useRouter } from 'expo-router';
import { DrawerNavigationProp } from '@react-navigation/drawer';
import { useAuthStore } from '@/features/auth/store/useAuthStore';
import { useNotificationStore } from '@/features/notifications/hooks/useNotificationStore';
import { UserCalendarModal } from './UserCalendarModal';
import { LoginPromptModal } from '@/common/components/LoginPromptModal';

export const Header = () => {
  const navigation = useNavigation<DrawerNavigationProp<any>>();
  const router = useRouter();
  const { isAuthenticated } = useAuthStore();
  const { notifications } = useNotificationStore();

  const hasUnreadNotifications = notifications.some(n => n.isUnread);

  const [isCalendarOpen, setIsCalendarOpen] = useState(false);
  const [loginPromptContent, setLoginPromptContent] = useState<{ title: string; message: string } | null>(null);

  const handleCalendarPress = () => {
    if (isAuthenticated) {
      setIsCalendarOpen(true);
    } else {
      setLoginPromptContent({
        title: "Unlock Your Calendar",
        message: "Please sign in to view your upcoming appointments and manage your bookings."
      });
    }
  };

  const handleNotificationPress = () => {
    if (isAuthenticated) {
      router.push('/(root)/(drawer)/notifications');
    } else {
      setLoginPromptContent({
        title: "Stay Updated",
        message: "Please sign in to view your notifications, booking updates, and exclusive offers."
      });
    }
  };

  const handleProfilePress = () => {
    if (isAuthenticated) {
      router.push("/(root)/(drawer)/profile");
    } else {
      setLoginPromptContent({
        title: "Access Profile",
        message: "Please sign in to view and customize your beauty profile preferences."
      });
    }
  };

  return (
    <>
      <View className="flex-row items-center px-4 py-2 bg-transparent">
        <View style={{ width: 40 }} className="items-start">
          <IconButton icon="Menu" onPress={() => navigation.openDrawer?.()} size={20} />
        </View>

        <View className="flex-1 items-center">
          <Image
            source={require("@/assets/logos/stryk-logo-transparent-removebg-preview.png")}
            style={{ width: 80, height: 22 }}
            contentFit="contain"
          />
        </View>

        <View style={{ width: 40 }} className="items-end">
          <View className="relative">
            <IconButton icon="Bell" size={20} onPress={handleNotificationPress} />
            {hasUnreadNotifications && (
              <View className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full border border-[#F7F4F2]" />
            )}
          </View>
        </View>
      </View>

      <UserCalendarModal
        open={isCalendarOpen}
        onClose={() => setIsCalendarOpen(false)}
      />

      {loginPromptContent && (
        <LoginPromptModal
          open={!!loginPromptContent}
          onClose={() => setLoginPromptContent(null)}
          title={loginPromptContent.title}
          message={loginPromptContent.message}
        />
      )}
    </>
  );
};
