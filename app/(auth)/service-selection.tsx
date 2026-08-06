import React from "react";
import {
  View,
  ScrollView,
  TouchableOpacity,
  StatusBar,
} from "react-native";
import { Image } from "expo-image";
import {
  HelpCircle,
  Home,
  Store,
  User,
  Clock,
  ShieldCheck,
  Star,
  Users,
  ArrowRight,
  Repeat,
} from "lucide-react-native";
import { useRouter } from "expo-router";
import Typography from "@/common/components/Typography";
import { useHomeStore } from "@/features/home/hooks/useHomeStore";
import { useAuthStore } from "@/features/auth/store/useAuthStore";


const ServiceSelectionScreen = () => {
  const router = useRouter();

  return (
    <View className="flex-1 bg-white">
      <StatusBar barStyle="dark-content" />
      
      {/* Header */}
      <View className="flex-row justify-between items-center px-6 pt-12 pb-4">
        <View style={{ width: 24 }} />
        <Typography variant="bold" size={20} className="tracking-[4px] uppercase">
          Stryk
        </Typography>
        <TouchableOpacity>
          <HelpCircle size={24} color="#6B6B6B" />
        </TouchableOpacity>
      </View>

      <ScrollView 
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
      >
        {/* Intro */}
        <View className="items-center px-8 mt-6">
          <Typography 
            variant="medium" 
            size={14} 
            color="#A88B7E" 
            className="uppercase tracking-widest"
          >
            Let's get started
          </Typography>
          <Typography 
            variant="bold" 
            size={26} 
            className="text-center mt-2 leading-[40px] text-text-primary"
          >
            Where would you like{"\n"}your service?
          </Typography>
          <Typography 
            size={14} 
            className="text-center text-text-secondary mt-4 leading-5"
          >
            Choose the option that works best for you.{"\n"}You can change this anytime.
          </Typography>
        </View>

        {/* Cards Section */}
        <View className="px-6 py-8">
          {/* At Home Card */}
          <View 
            className="bg-[#F9F5F2] rounded-3xl overflow-hidden mb-6"
            style={{ borderWidth: 1, borderColor: "#E5DCD5" }}
          >
            <View className="relative">
              <Image 
                source={require("@/assets/images/at-home.png")}
                style={{ width: "100%", height: 140 }}
                contentFit="cover"
              />
              <View 
                className="absolute -bottom-6 left-1/2 -ml-8 w-16 h-16 bg-white rounded-full items-center justify-center shadow-sm"
                style={{ borderWidth: 1, borderColor: "#E5DCD5" }}
              >
                <Home size={28} color="#A88B7E" />
              </View>
            </View>

            <View className="px-6 pt-8 pb-5 items-center">
              <Typography variant="bold" size={20}>At Home</Typography>
              <Typography size={13} className="text-center text-text-secondary mt-2">
                Get professional services{"\n"}at your location.
              </Typography>

              <View className="w-full mt-6 gap-3">
                <View className="flex-row items-center">
                  <View className="w-8 h-8 rounded-full bg-white items-center justify-center mr-3">
                    <User size={16} color="#A88B7E" />
                  </View>
                  <Typography size={13} color="#6B6B6B">Personalized experience</Typography>
                </View>
                <View className="flex-row items-center">
                  <View className="w-8 h-8 rounded-full bg-white items-center justify-center mr-3">
                    <Clock size={16} color="#A88B7E" />
                  </View>
                  <Typography size={13} color="#6B6B6B">Flexible scheduling</Typography>
                </View>
                <View className="flex-row items-center">
                  <View className="w-8 h-8 rounded-full bg-white items-center justify-center mr-3">
                    <ShieldCheck size={16} color="#A88B7E" />
                  </View>
                  <Typography size={13} color="#6B6B6B">Trusted professionals</Typography>
                </View>
              </View>

              <TouchableOpacity 
                className="bg-[#BFA695] w-full py-4 rounded-2xl mt-6 flex-row justify-center items-center"
                onPress={() => {
                  useAuthStore.getState().setSelectedServiceType("at-home");
                  useHomeStore.getState().setServiceType("at-home");
                  router.replace("/explore");
                }}
              >
                <Typography variant="semibold" color="#FFFFFF" className="mr-2">
                  Select At Home
                </Typography>
                <ArrowRight size={18} color="#FFFFFF" />
              </TouchableOpacity>
            </View>
          </View>

          {/* At Salon Card */}
          <View 
            className="bg-white rounded-3xl overflow-hidden"
            style={{ borderWidth: 1, borderColor: "#F0F0F0" }}
          >
            <View className="relative">
              <Image 
                source={{ uri: "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=1000&auto=format&fit=crop" }}
                style={{ width: "100%", height: 140 }}
                contentFit="cover"
              />
              <View 
                className="absolute -bottom-6 left-1/2 -ml-8 w-16 h-16 bg-white rounded-full items-center justify-center shadow-sm"
                style={{ borderWidth: 1, borderColor: "#F0F0F0" }}
              >
                <Store size={28} color="#6B6B6B" />
              </View>
            </View>

            <View className="px-6 pt-8 pb-5 items-center">
              <Typography variant="bold" size={20}>At Salon</Typography>
              <Typography size={13} className="text-center text-text-secondary mt-2">
                Visit a nearby salon{"\n"}and enjoy.
              </Typography>

              <View className="w-full mt-6 gap-3">
                <View className="flex-row items-center">
                  <View className="w-8 h-8 rounded-full bg-[#F5F5F5] items-center justify-center mr-3">
                    <Star size={16} color="#6B6B6B" />
                  </View>
                  <Typography size={13} color="#6B6B6B">Premium salon experience</Typography>
                </View>
                <View className="flex-row items-center">
                  <View className="w-8 h-8 rounded-full bg-[#F5F5F5] items-center justify-center mr-3">
                    <Users size={16} color="#6B6B6B" />
                  </View>
                  <Typography size={13} color="#6B6B6B">Multiple experts available</Typography>
                </View>
                <View className="flex-row items-center">
                  <View className="w-8 h-8 rounded-full bg-[#F5F5F5] items-center justify-center mr-3">
                    <ShieldCheck size={16} color="#6B6B6B" />
                  </View>
                  <Typography size={13} color="#6B6B6B">Hygienic & professional</Typography>
                </View>
              </View>

              <TouchableOpacity 
                className="bg-white border border-[#F0F0F0] w-full py-4 rounded-2xl mt-8 flex-row justify-center items-center"
                onPress={() => {
                  useAuthStore.getState().setSelectedServiceType("at-salon");
                  useHomeStore.getState().setServiceType("at-salon");
                  router.replace("/explore");
                }}
              >
                <Typography variant="semibold" color="#0B0B0B" className="mr-2">
                  Select At Salon
                </Typography>
                <ArrowRight size={18} color="#0B0B0B" />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Footer */}
        <View className="items-center mt-4">
          <View className="w-10 h-10 rounded-full bg-[#F5F5F5] items-center justify-center mb-4">
            <Repeat size={20} color="#6B6B6B" />
          </View>
          <Typography variant="semibold" size={16}>You can switch anytime</Typography>
          <Typography size={13} color="#6B6B6B" className="mt-1 text-center">
            Your preference is saved for a better experience.
          </Typography>
        </View>
      </ScrollView>
    </View>
  );
};

export default ServiceSelectionScreen;
