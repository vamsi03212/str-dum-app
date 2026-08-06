import React from "react";
import { View, ScrollView, TouchableOpacity, Dimensions } from "react-native";
import { 
  ArrowLeft, 
  Star, 
  Clock, 
  Target, 
  ChevronRight,
  MapPin
} from "lucide-react-native";
import { Image } from "expo-image";
import { useRouter, useLocalSearchParams } from "expo-router";
import Typography from "@/common/components/Typography";
import { SafeAreaView } from "react-native-safe-area-context";

const { width } = Dimensions.get("window");

const PORTFOLIO = [
  "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?q=80&w=400&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1560066984-138dadb4c035?q=80&w=400&auto=format&fit=crop"
];

const ProviderProfileScreen = () => {
  const router = useRouter();
  const params = useLocalSearchParams();

  return (
    <View className="flex-1 bg-white">
      <ScrollView showsVerticalScrollIndicator={false} className="flex-1">
        {/* Header Background */}
        <View className="h-64 w-full relative">
          <Image 
            source={{ uri: "https://images.unsplash.com/photo-1562322140-8baeececf3df?q=80&w=800&auto=format&fit=crop" }}
            style={{ width: "100%", height: "100%" }}
            contentFit="cover"
            blurRadius={20}
          />
          <View className="absolute inset-0 bg-white/20" />
          
          <SafeAreaView edges={["top"]} className="absolute top-0 left-0 right-0 px-4">
            <TouchableOpacity 
              onPress={() => router.back()}
              className="w-10 h-10 items-center justify-center rounded-full bg-white/50"
            >
              <ArrowLeft size={20} color="#0B0B0B" />
            </TouchableOpacity>
          </SafeAreaView>

          <View className="absolute -bottom-16 left-0 right-0 items-center">
            <View className="w-32 h-32 rounded-full border-4 border-white overflow-hidden">
              <Image 
                source={{ uri: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=400&auto=format&fit=crop" }}
                style={{ width: "100%", height: "100%" }}
              />
            </View>
          </View>
        </View>

        {/* Profile Info */}
        <View className="mt-20 items-center px-4">
          <Typography variant="semibold" size={24}>Sandy Müller</Typography>
          <Typography color="#6B6B6B" size={14} className="mt-1">
            Hairstylist · Zurich
          </Typography>
          
          <View className="flex-row items-center mt-3">
            <Star size={16} color="#FFD700" fill="#FFD700" />
            <Typography variant="semibold" size={14} className="ml-1">4.9</Typography>
            <View className="flex-row ml-2 gap-0.5">
              {[1, 2, 3, 4].map((i) => (
                <Star key={i} size={14} color="#FFD700" fill="#FFD700" />
              ))}
              <Star size={14} color="#D9D9D9" fill="#D9D9D9" />
            </View>
            <Typography color="#6B6B6B" size={14} className="ml-1">
              (128 reviews)
            </Typography>
          </View>

          {/* Quick Info Cards */}
          <View className="w-full mt-6 bg-[#F9F5F2] rounded-3xl p-4 border border-[#E5DCD5] gap-4">
            <View className="flex-row items-center">
              <View className="w-10 h-10 rounded-full bg-white items-center justify-center mr-3 border border-[#E5DCD5]">
                <Clock size={18} color="#A88B7E" />
              </View>
              <View>
                <Typography size={12} color="#6B6B6B">Next available:</Typography>
                <Typography variant="semibold" size={14}>18:00 today</Typography>
              </View>
            </View>
            <View className="h-[1px] bg-[#E5DCD5]" />
            <View className="flex-row items-center justify-between">
              <View className="flex-row items-center">
                <View className="w-10 h-10 rounded-full bg-white items-center justify-center mr-3 border border-[#E5DCD5]">
                  <Target size={18} color="#A88B7E" />
                </View>
                <View>
                  <Typography size={12} color="#6B6B6B">Price range:</Typography>
                  <Typography variant="semibold" size={14}>From CHF 49</Typography>
                </View>
              </View>
              <View className="flex-row items-center">
                <MapPin size={16} color="#A88B7E" />
                <Typography size={12} color="#6B6B6B" className="ml-1">350 m away</Typography>
              </View>
            </View>
          </View>
        </View>

        {/* Portfolio */}
        <View className="mt-8 px-4">
          <View className="flex-row justify-between items-center mb-4">
            <Typography variant="semibold" size={18}>Portfolio</Typography>
            <TouchableOpacity className="flex-row items-center">
              <Typography size={13} color="#6B6B6B">See all</Typography>
              <ChevronRight size={16} color="#6B6B6B" />
            </TouchableOpacity>
          </View>
          <View className="flex-row gap-3">
            {PORTFOLIO.map((img, idx) => (
              <View key={idx} className="flex-1 aspect-square rounded-2xl overflow-hidden border border-[#F0F0F0]">
                <Image source={{ uri: img }} style={{ width: "100%", height: "100%" }} />
              </View>
            ))}
          </View>
        </View>

        {/* Services */}
        <View className="mt-8 px-4">
          <Typography variant="semibold" size={18} className="mb-4">Services</Typography>
          <View className="bg-[#F9F5F2] rounded-3xl border border-[#E5DCD5]">
            <View className="p-4 flex-row justify-between items-center">
              <View>
                <Typography variant="semibold" size={16}>Women's Haircut</Typography>
                <Typography size={13} color="#6B6B6B" className="mt-1">45 mins</Typography>
              </View>
              <Typography variant="semibold" size={16}>CHF 49</Typography>
            </View>
            <View className="h-[1px] bg-[#E5DCD5] mx-4" />
            <TouchableOpacity className="py-4 items-center">
              <Typography variant="medium" size={14} color="#6B6B6B">Full list & pricing</Typography>
            </TouchableOpacity>
          </View>
        </View>

        {/* Reviews */}
        <View className="mt-8 px-4 mb-32">
          <View className="flex-row justify-between items-center mb-4">
            <Typography variant="semibold" size={18}>Reviews</Typography>
            <TouchableOpacity className="flex-row items-center">
              <Typography size={13} color="#6B6B6B">See all</Typography>
              <ChevronRight size={16} color="#6B6B6B" />
            </TouchableOpacity>
          </View>
          <View className="bg-[#F9F5F2] rounded-3xl p-4 border border-[#E5DCD5]">
            <View className="flex-row justify-between items-start">
              <View className="flex-row items-center">
                <View className="w-10 h-10 rounded-full overflow-hidden border border-[#E5DCD5]">
                  <Image 
                    source={{ uri: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=200&auto=format&fit=crop" }} 
                    style={{ width: "100%", height: "100%" }} 
                  />
                </View>
                <View className="ml-3">
                  <Typography variant="semibold" size={14}>Christa L.</Typography>
                  <View className="flex-row mt-0.5">
                    {[1,2,3,4].map(i => <Star key={i} size={12} color="#FFD700" fill="#FFD700" />)}
                  </View>
                </View>
              </View>
              <Typography size={12} color="#6B6B6B">5 days ago</Typography>
            </View>
            <Typography size={14} className="mt-3 leading-5" color="#0B0B0B">
              Absolutely amazing! The best haircut I've ever had. Sandy is so professional and kind.
            </Typography>
            <View className="flex-row items-center mt-3">
              <Typography size={12} color="#6B6B6B">Haircut</Typography>
              <View className="mx-2 w-1 h-1 rounded-full bg-[#D9D9D9]" />
              <Typography size={12} color="#6B6B6B">CHF 55</Typography>
            </View>
          </View>
        </View>
      </ScrollView>

      {/* Bottom Action */}
      <View className="absolute bottom-0 left-0 right-0 p-6 bg-white border-t border-[#F0F0F0]">
        <TouchableOpacity 
          className="bg-[#2D2D2D] w-full py-4 rounded-2xl items-center"
          onPress={() => router.push("/(root)/booking-screen")}
        >
          <Typography color="#FFFFFF" variant="semibold" size={16}>Book Appointment</Typography>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default ProviderProfileScreen;
