import React from "react";
import { View, ScrollView, TouchableOpacity } from "react-native";
import { 
  CheckCircle2,
  Calendar,
  Clock,
  CreditCard,
  Star
} from "lucide-react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import Typography from "@/common/components/Typography";
import { SafeAreaView } from "react-native-safe-area-context";

const ConfirmationScreen = () => {
  const router = useRouter();

  return (
    <View className="flex-1 bg-white">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        <View className="items-center px-4 pt-16 pb-10">
          {/* Confetti & Checkmark */}
          <View className="relative items-center justify-center mb-6">
            <View className="w-20 h-20 bg-[#F9F5F2] rounded-full items-center justify-center">
              <CheckCircle2 size={40} color="#A88B7E" />
            </View>
            {/* Simple confetti representations using absolute views */}
            <View className="absolute -top-4 -left-4 w-2 h-2 rounded-full bg-[#BFA695]" />
            <View className="absolute -top-2 right-0 w-1.5 h-1.5 rounded-full bg-[#ECE7E1]" />
            <View className="absolute bottom-0 -right-4 w-2 h-2 rounded-full bg-[#DBD4CE]" />
            <View className="absolute bottom-4 -left-8 w-1.5 h-1.5 rounded-full bg-[#BFA695]" />
          </View>

          <Typography variant="semibold" size={24} className="text-center">Booking Confirmed</Typography>
          <Typography size={16} color="#0B0B0B" className="text-center mt-3">Your appointment is booked!</Typography>
          <Typography size={14} color="#6B6B6B" className="text-center mt-1">
            Women's Haircut with Sandy Müller
          </Typography>
          <Typography size={14} color="#0B0B0B" variant="medium" className="text-center mt-3">
            Today · 18:00
          </Typography>

          <View className="mt-8 mb-6 h-[1px] w-full bg-[#F0F0F0]" />
          <Typography variant="semibold" size={18}>Total: CHF 49</Typography>
        </View>

        {/* Details Card */}
        <View className="mx-4 p-4 bg-white rounded-3xl border border-[#F0F0F0]">
          <View className="flex-row items-center mb-6">
            <View className="w-14 h-14 rounded-full overflow-hidden border border-[#F0F0F0]">
              <Image 
                source={{ uri: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=200&auto=format&fit=crop" }} 
                style={{ width: "100%", height: "100%" }} 
              />
            </View>
            <View className="ml-3">
              <Typography variant="semibold" size={16}>Sandy Müller</Typography>
              <Typography color="#6B6B6B" size={12}>Hairstylist · Zurich</Typography>
              <View className="flex-row items-center mt-1">
                <Star size={12} color="#FFD700" fill="#FFD700" />
                <Typography variant="semibold" size={11} className="ml-1">4.9</Typography>
                <Typography color="#6B6B6B" size={11} className="ml-1">(128 reviews)</Typography>
              </View>
            </View>
          </View>

          <View className="gap-4">
            <View className="flex-row items-center">
              <Calendar size={18} color="#6B6B6B" />
              <Typography size={14} color="#0B0B0B" className="ml-3">Today · Tue, Apr 23</Typography>
            </View>
            <View className="flex-row items-center">
              <Clock size={18} color="#6B6B6B" />
              <Typography size={14} color="#0B0B0B" className="ml-3">18:00-18:45</Typography>
            </View>
            <View className="flex-row items-center">
              <CreditCard size={18} color="#6B6B6B" />
              <Typography size={14} color="#0B0B0B" className="ml-3">Visa ···· 4242</Typography>
            </View>
          </View>

          <TouchableOpacity 
            className="mt-8 bg-[#F9F5F2] py-4 rounded-2xl items-center border border-[#E5DCD5]"
            onPress={() => router.push("/my-bookings")}
          >
            <Typography variant="semibold" size={14} color="#0B0B0B">View Bookings</Typography>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </View>
  );
};

export default ConfirmationScreen;
