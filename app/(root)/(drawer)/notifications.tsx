import React from "react";
import { View, ScrollView, StatusBar, TouchableOpacity } from "react-native";
import { CheckCheck } from "lucide-react-native";
import { useRouter } from "expo-router";
import ScreenHeader from "@/common/components/ScreenHeader";
import SearchInput from "@/common/components/SearchInput";
import Typography from "@/common/components/Typography";
import { useNotificationStore } from "@/features/notifications/hooks/useNotificationStore";
import NotificationItem from "@/features/notifications/components/NotificationItem";
import { API } from "@/core/url";
import { useFocusEffect } from "expo-router";
import { RefreshControl, BackHandler } from "react-native";

import { useDebounce } from "@/common/hooks/useDebounce";

const Notifications = () => {
  const router = useRouter();
  const { notifications, markAsRead, markAllAsRead, fetchNotifications } = useNotificationStore();
  const [refreshing, setRefreshing] = React.useState(false);
  const [searchQuery, setSearchQuery] = React.useState("");
  const debouncedSearch = useDebounce(searchQuery, 300);

  useFocusEffect(
    React.useCallback(() => {
      fetchNotifications(API);

      const onBackPress = () => {
        if (router.canGoBack()) {
          router.back();
        } else {
          router.navigate('/explore/discovery');
        }
        return true;
      };

      const subscription = BackHandler.addEventListener('hardwareBackPress', onBackPress);
      return () => subscription.remove();
    }, [notifications])
  );

  const onRefresh = async () => {
    setRefreshing(true);
    await fetchNotifications(API);
    setRefreshing(false);
  };

  const displayedNotifications = React.useMemo(() => {
    if (!debouncedSearch) return notifications;
    const lowerQuery = debouncedSearch.toLowerCase();
    return notifications.filter((n) => 
      n.title?.toLowerCase().includes(lowerQuery) || 
      n.message?.toLowerCase().includes(lowerQuery)
    );
  }, [notifications, debouncedSearch]);

  const CATEGORIES = ["Today", "Yesterday", "Earlier"];
  const unreadCount = displayedNotifications.filter((n) => n.isUnread).length;

  return (
    <View className="flex-1 bg-[#F7F4F2]">
      <StatusBar barStyle="dark-content" backgroundColor="#F7F4F2" />

      {/* Header */}
      <ScreenHeader
        title="Notifications"
        onBack={() => {
          if (router.canGoBack()) {
            router.back();
          } else {
            router.navigate('/explore/discovery');
          }
        }}
      />

      <ScrollView 
        showsVerticalScrollIndicator={false} 
        className="flex-1"
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} tintColor="#BBAEA5" />
        }
      >
        {/* Search + Mark all read row */}
        <View className="px-4 py-2 mt-4 mb-2">
          <SearchInput 
            placeholder="Search notifications..." 
            value={searchQuery}
            onChangeText={setSearchQuery}
          />
          {unreadCount > 0 && (
            <TouchableOpacity
              onPress={() => markAllAsRead(API)}
              activeOpacity={0.75}
              className="flex-row items-center self-end mt-3 gap-1"
            >
              <CheckCheck size={15} color="#BBAEA5" strokeWidth={2} />
              <Typography size={13} color="#BBAEA5" variant="medium">
                Mark all as read ({unreadCount})
              </Typography>
            </TouchableOpacity>
          )}
        </View>

        {/* Notifications List */}
        <View className="px-6 mt-2">
          {CATEGORIES.map((cat) => {
            const catItems = displayedNotifications.filter(
              (item) => item.category === cat
            );
            if (catItems.length === 0) return null;

            return (
              <View key={cat} className="mb-4">
                <Typography
                  variant="semibold"
                  size={15}
                  color="#2D2D2D"
                  className="mb-4"
                >
                  {cat}
                </Typography>
                {catItems.map((item) => (
                  <NotificationItem
                    key={item.id}
                    item={item}
                    onPress={() => markAsRead(item.id, API)}
                  />
                ))}
              </View>
            );
          })}
        </View>

        {displayedNotifications.length === 0 && (
          <View className="flex-1 items-center justify-center mt-20 px-10">
            <Typography variant="bold" size={18} color="#2D2D2D">
              No notifications yet
            </Typography>
            <Typography size={14} color="#6B6B6B" className="text-center mt-2">
              We'll notify you when something important happens.
            </Typography>
          </View>
        )}
      </ScrollView>
    </View>
  );
};

export default Notifications;

