import React, { useCallback, useState } from "react";
import { 
  View, 
  ScrollView, 
  TouchableOpacity, 
  StatusBar, 
  BackHandler,
  Dimensions
} from "react-native";
import { Image } from "expo-image";
import { 
  Settings, 
  ChevronRight, 
  LogOut,
  HelpCircle,
  ShieldCheck,
  CreditCard,
  Bell,
  Heart,
  Star,
  User,
  Calendar,
  MapPin,
  Pencil
} from "lucide-react-native";
import { useRouter, useFocusEffect } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { s } from "react-native-size-matters";
import Typography from "@/common/components/Typography";
import ScreenHeader from "@/common/components/ScreenHeader";
import { useAuthStore } from "@/features/auth/store/useAuthStore";
import { useBooking } from "@/features/booking/hooks/useBooking";

// --- Sub-components (Code Splitting) ---

const ProfileHeader = ({ user }: { user: any }) => (
  <View className="flex-row items-center px-4 py-6 bg-white rounded-2xl border border-[#E5E5E5] mx-4 mt-4">
    <View className="relative">
      <View className="p-1 rounded-full border-2 border-[#BBAEA5]">
        <Image
          source={{ uri: user?.profilePic || `https://ui-avatars.com/api/?name=${user?.name || "User"}&background=BBAEA5&color=fff&size=256` }}
          style={{ width: s(70), height: s(70), borderRadius: s(35) }}
          contentFit="cover"
        />
      </View>
      <View className="absolute -bottom-1 -right-1 w-6 h-6 bg-green-500 rounded-full border-4 border-white" />
    </View>
    <View className="ml-5 flex-1">
      <Typography variant="bold" size={22} className="text-[#0B0B0B]">{user?.name || "User Name"}</Typography>
      <Typography size={13} className="text-[#6B6B6B] mt-0.5">{user?.email || user?.phone}</Typography>
      <Typography variant="medium" size={13} className="text-[#BBAEA5] mt-1 uppercase tracking-widest">Premium Member</Typography>
    </View>
  </View>
);

const ProfileStats = ({ bookingsCount, age, zipcode }: { bookingsCount: number; age: string; zipcode: string }) => (
  <View className="flex-row mx-4 mt-4 bg-white rounded-2xl border border-[#E5E5E5] p-4 justify-between">
    <View className="items-center flex-[1.2]">
      <Typography variant="bold" size={18} className="text-[#0B0B0B]">{bookingsCount}</Typography>
      <Typography variant="semibold" size={10} className="text-[#BBAEA5] uppercase tracking-tighter mt-1">Bookings</Typography>
    </View>
    <View className="w-[1px] h-6 bg-[#E5E5E5] self-center" />
    <View className="items-center flex-[0.8]">
      <Typography variant="bold" size={18} className="text-[#0B0B0B]">{age || "24"}</Typography>
      <Typography variant="semibold" size={10} className="text-[#BBAEA5] uppercase tracking-tighter mt-1">Age</Typography>
    </View>
    <View className="w-[1px] h-6 bg-[#E5E5E5] self-center" />
    <View className="items-center flex-[1.6]">
      <Typography variant="bold" size={18} className="text-[#0B0B0B]">{zipcode || "1001"}</Typography>
      <Typography variant="semibold" size={10} className="text-[#BBAEA5] uppercase tracking-tighter mt-1">Zipcode</Typography>
    </View>
  </View>
);

const ProfileMenuItem = ({ 
  icon: Icon, 
  title, 
  subtitle, 
  onPress, 
  isLast = false,
  danger = false
}: { 
  icon: any; 
  title: string; 
  subtitle?: string; 
  onPress?: () => void;
  isLast?: boolean;
  danger?: boolean;
}) => (
  <TouchableOpacity 
    onPress={onPress}
    activeOpacity={0.7}
    className={`flex-row items-center py-4 ${!isLast ? "border-b border-[#F5F1EE]" : ""}`}
  >
    <View 
      className={`w-10 h-10 rounded-2xl items-center justify-center mr-4 shadow-sm`}
      style={{
        backgroundColor: danger ? "#FFF1F2" : "#FAF6F3",
      }}
    >
      <Icon 
        size={18} 
        color={danger ? "#F43F5E" : "#C49B7A"} 
        strokeWidth={2.2}
      />
    </View>
    <View className="flex-1">
      <Typography variant="bold" size={15} color={danger ? "#F43F5E" : "#0B0B0B"}>
        {title}
      </Typography>
      {subtitle && (
        <Typography size={12} color="#78716C" className="mt-1 font-medium">
          {subtitle}
        </Typography>
      )}
    </View>
    {!danger && <ChevronRight size={16} color="#BBAEA5" strokeWidth={2.5} />}
  </TouchableOpacity>
);

const ProfileSection = ({ title, children }: { title: string; children: React.ReactNode }) => (
  <View className="px-4 mt-6">
    <Typography variant="bold" size={16} className="text-[#0B0B0B] mb-3 ml-2">
      {title}
    </Typography>
    <View className="bg-white rounded-3xl px-4 border border-[#F0ECE9] shadow-sm">
      {children}
    </View>
  </View>
);

// --- Main Component ---

const Profile = () => {
  const router = useRouter();
  const { user, logout } = useAuthStore();
  const { filteredBookings } = useBooking(); // Using this to get initial booking count simulation

  const handleBack = () => {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace("/explore/discovery");
    }
    return true;
  };

  useFocusEffect(
    useCallback(() => {
      const subscription = BackHandler.addEventListener(
        "hardwareBackPress",
        handleBack
      );
      return () => subscription.remove();
    }, [])
  );

  const handleLogout = () => {
    logout();
    router.replace("/explore/discovery");
  };

  return (
    <SafeAreaView edges={["top"]} className="flex-1 bg-[#F7F4F2]">
      <StatusBar barStyle="dark-content" />
      
      <ScreenHeader 
        title="My Profile" 
        onBack={handleBack}
        showBackButton={true}
        useSafeArea={false}
      />

      <ScrollView showsVerticalScrollIndicator={false} className="flex-1 pb-10">
        <ProfileHeader user={user} />
        
        <ProfileStats 
          bookingsCount={filteredBookings.length || 0} 
          age={user?.age} 
          zipcode={user?.zipcode} 
        />

        <ProfileSection title="Account Settings">
          <ProfileMenuItem 
            icon={Bell} 
            title="Notifications" 
            subtitle="Manage alerts and news" 
            onPress={() => router.push("/notifications")}
          />
          <ProfileMenuItem 
            icon={Heart} 
            title="My Favorites" 
            subtitle="View your saved salons" 
            onPress={() => router.push("/favorites")}
          />
          <ProfileMenuItem 
            icon={CreditCard} 
            title="Payment Methods" 
            subtitle="Saved cards and billing" 
            isLast={true}
          />
        </ProfileSection>

        <ProfileSection title="Support & Info">
          <ProfileMenuItem 
            icon={HelpCircle} 
            title="Help & Support" 
            subtitle="FAQs and contact us" 
            onPress={() => router.push("/help")}
          />
          <ProfileMenuItem 
            icon={ShieldCheck} 
            title="Privacy Policy" 
            subtitle="Data usage and security" 
            isLast={true}
          />
        </ProfileSection>

        {/* Premium Styled Logout Button at the bottom */}
        <View className="px-4 mt-8 mb-10">
          <TouchableOpacity 
            activeOpacity={0.8}
            onPress={handleLogout}
            className="w-full bg-[#FFF1F2] border border-[#FEE2E2] py-4 rounded-2xl flex-row items-center justify-center"
          >
            <LogOut size={18} color="#EF4444" strokeWidth={2.5} />
            <Typography variant="bold" size={16} color="#EF4444" className="ml-3">
              Logout
            </Typography>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Profile;
