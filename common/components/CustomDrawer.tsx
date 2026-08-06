import React from "react";
import { View, TouchableOpacity, ScrollView } from "react-native";
import {
  DrawerContentComponentProps,
  DrawerItemList,
} from "@react-navigation/drawer";
import {
  Bell,
  Settings,
  HelpCircle,
  LogOut,
  ChevronRight,
  Heart,
  Calendar,
  Search,
} from "lucide-react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import Typography from "./Typography";
import { LoginPromptModal } from "./LoginPromptModal";

const MENU_ITEMS = [
  { label: "Explore", icon: Search, route: "/explore/discovery" },
  { label: "My Bookings", icon: Calendar, route: "/my-bookings" },
  { label: "Notifications", icon: Bell, route: "/notifications" },
  { label: "Favorites", icon: Heart, route: "/favorites" },
  // { label: "Settings", icon: Settings, route: "/settings" },
  // { label: "Help & Support", icon: HelpCircle, route: "/help" },
];

import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { useFavoriteStore } from "@/features/favorites/store/useFavoriteStore";

const CustomDrawer = (props: DrawerContentComponentProps) => {
  const router = useRouter();
  const { user, logout, isAuthenticated } = useAuthStore();
  const [isLoginPromptOpen, setIsLoginPromptOpen] = React.useState(false);

  const handleLogout = () => {
    props.navigation.closeDrawer();
    logout();
    useFavoriteStore.setState({ favoriteIds: [] });
    router.replace("/explore");
  };

  return (
    <View className="flex-1 bg-white">
      {/* Edge-to-edge Profile Header */}
      <View className="bg-[#C49B7A] rounded-br-3xl">
        <SafeAreaView edges={["top"]}>
          <TouchableOpacity
            activeOpacity={0.9}
            className="px-6 pt-6 pb-8 flex-row items-center"
            onPress={() => {
              props.navigation.closeDrawer();
              if (!isAuthenticated) {
                setIsLoginPromptOpen(true);
              } else {
                router.navigate("/profile");
              }
            }}
          >
            <View className="w-[72px] h-[72px] rounded-full border-[3px] border-[#FFFFFF] p-0.5 bg-white shadow-sm relative">
              <Image
                source={{ uri: `https://ui-avatars.com/api/?name=${user?.name || "User"}&background=FFFFFF&color=C49B7A&size=128&bold=true` }}
                style={{ width: "100%", height: "100%", borderRadius: 40 }}
              />
            </View>
            
            <View className="ml-5 flex-1 justify-center">
              <Typography variant="bold" size={22} color="#FFFFFF" className="mb-0.5" numberOfLines={1}>
                {user?.name || "Welcome"}
              </Typography>
              <Typography variant="medium" size={13} color="#FFFFFF" style={{ opacity: 0.9 }}>
                {isAuthenticated ? "View & Edit Profile" : "Sign in to Stryk"}
              </Typography>
            </View>
            <View 
              className="w-10 h-10 bg-[#00000020] items-center justify-center ml-2" 
              style={{ borderRadius: 20 }}
            >
              <ChevronRight size={20} color="#FFFFFF" />
            </View>
          </TouchableOpacity>
        </SafeAreaView>
      </View>

      {/* Menu Items Area */}
      <View className="flex-1">
        <ScrollView className="flex-1 pt-6 px-4">
          {MENU_ITEMS.map((item, index) => {
            const Icon = item.icon;
            return (
              <TouchableOpacity
                key={index}
                className="flex-row items-center py-3.5 px-4 mb-2"
                onPress={() => {
                  props.navigation.closeDrawer();
                  const protectedRoutes = ["/notifications", "/favorites", "/settings", "/my-bookings"];
                  if (!isAuthenticated && protectedRoutes.includes(item.route)) {
                    setIsLoginPromptOpen(true);
                  } else {
                    router.navigate(item.route as any);
                  }
                }}
              >
                <Icon size={22} color="#0B0B0B" />
                <Typography variant="semibold" size={16} className="ml-4 flex-1 text-[#0B0B0B]">
                  {item.label}
                </Typography>
                <ChevronRight size={18} color="#BBAEA5" />
              </TouchableOpacity>
            );
          })}
        </ScrollView>

        {/* Logout Section */}
        <View className="px-6 pt-4 pb-4 border-t border-[#E5E5E5]">
          {isAuthenticated && (
            <TouchableOpacity
              className="flex-row items-center p-4 rounded-2xl bg-[#FFF5F5] border border-[#FEE2E2]"
              onPress={handleLogout}
            >
              <View className="w-8 h-8 rounded-full bg-white items-center justify-center">
                <LogOut size={16} color="#EF4444" />
              </View>
              <Typography color="#EF4444" variant="semibold" size={16} className="ml-3">Logout</Typography>
            </TouchableOpacity>
          )}
          <Typography size={12} color="#A3A3A3" className="text-center mt-3 font-medium">Version 1.0.0</Typography>
        </View>
      </View>

      <LoginPromptModal
        open={isLoginPromptOpen}
        onClose={() => setIsLoginPromptOpen(false)}
        title="Sign In Required"
        message="Please sign in to access your profile, notifications, and settings."
      />
    </View>
  );
};

export default CustomDrawer;
