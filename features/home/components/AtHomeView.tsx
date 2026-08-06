import React from "react";
import { View, ScrollView, TouchableOpacity } from "react-native";
import {
  ChevronDown,
  MapPin,
  Search,
  Mic,
  Scissors,
  Hand,
  Flower2,
  Sparkles,
  Smile,
  LayoutGrid,
  Star,
  Clock,
  Heart,
  ChevronRight,
  ArrowLeft
} from "lucide-react-native";
import { Image } from "expo-image";
import { useRouter } from "expo-router";
import Typography from "@/common/components/Typography";
import SectionHeader from "@/common/components/SectionHeader";

const CATEGORIES = [
  { id: "1", name: "Haircut\ntoday", icon: Scissors, bgColor: "bg-[#F9F5F2]" },
  { id: "2", name: "Nails this\nweekend", icon: Hand, bgColor: "bg-white" },
  { id: "3", name: "Massage\nnow", icon: Flower2, bgColor: "bg-white" },
  { id: "4", name: "Makeup\ntomorrow", icon: Sparkles, bgColor: "bg-white" },
  { id: "5", name: "Facial this\nevening", icon: Smile, bgColor: "bg-white" },
  { id: "6", name: "More", icon: LayoutGrid, bgColor: "bg-white" },
];

const SEARCH_CHIPS = [
  "Haircut this evening",
  "Nails under CHF 40",
  "Home service makeup artist",
  "Massage near me",
  "Blowdry at home"
];

const PROFESSIONALS = [
  {
    id: "1",
    name: "Sandy Müller",
    role: "Hairstylist",
    rating: 4.9,
    distance: "3.2 km",
    location: "Zürich",
    price: "49",
    status: "Available today",
    time: "Today, 16:00",
    image: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "2",
    name: "Lina Costa",
    role: "Nail Technician",
    rating: 4.8,
    distance: "2.1 km",
    location: "Zürich",
    price: "39",
    status: "Available in 2 hrs",
    time: "Today, 15:30",
    image: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: "3",
    name: "Mike Rossi",
    role: "Massage Therapist",
    rating: 4.9,
    distance: "4.6 km",
    location: "Zürich",
    price: "69",
    status: "Available now",
    time: "Now",
    image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=800&auto=format&fit=crop"
  }
];

const AtHomeView = () => {
  const router = useRouter();

  return (
    <ScrollView className="flex-1 bg-white" showsVerticalScrollIndicator={false}>


      {/* Intro Section */}
      <View className="flex-row items-center px-4 mt-2 gap-4">
        <View className="w-14 h-14 bg-[#F9F5F2] rounded-2xl items-center justify-center">
          <View className="w-10 h-10 bg-white rounded-full items-center justify-center">
            <Scissors size={20} color="#A88B7E" />
          </View>
        </View>
        <View>
          <Typography variant="semibold" size={20}>At Home Services</Typography>
          <Typography size={13} color="#6B6B6B">Get professional services at your location</Typography>
        </View>
      </View>

      {/* Search Bar */}
      <View className="px-4 mt-6">
        <View className="flex-row items-center bg-[#F5F5F5] px-4 py-3 rounded-2xl">
          <Search size={20} color="#6B6B6B" />
          <Typography className="flex-1 ml-3 text-text-secondary" size={14}>
            What do you need at home?
          </Typography>
          <Mic size={20} color="#6B6B6B" />
        </View>
      </View>

      {/* Categories */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        className="mt-6"
        contentContainerStyle={{ paddingHorizontal: 16 }}
      >
        <View className="flex-row gap-3">
          {CATEGORIES.map((cat) => (
            <TouchableOpacity
              key={cat.id}
              className={`${cat.bgColor} w-24 h-28 rounded-2xl items-center justify-center border border-[#F0F0F0]`}
            >
              <View className="w-10 h-10 items-center justify-center mb-2">
                <cat.icon size={20} color={cat.bgColor === 'bg-[#F9F5F2]' ? '#A88B7E' : '#6B6B6B'} />
              </View>
              <Typography size={11} className="text-center px-1" color="#0B0B0B">
                {cat.name}
              </Typography>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>

      {/* Try searching for */}
      <View className="px-4 mt-8">
        <View className="flex-row justify-between items-center mb-3">
          <Typography variant="semibold" size={16}>Try searching for</Typography>
          <TouchableOpacity className="flex-row items-center">
            <Typography size={13} color="#6B6B6B">See all</Typography>
            <ChevronRight size={16} color="#6B6B6B" />
          </TouchableOpacity>
        </View>
        <View className="flex-row flex-wrap gap-2">
          {SEARCH_CHIPS.map((chip, idx) => (
            <TouchableOpacity
              key={idx}
              className="flex-row items-center bg-[#F5F5F5] px-3 py-2 rounded-full border border-[#F0F0F0]"
            >
              <Search size={14} color="#6B6B6B" />
              <Typography size={12} color="#0B0B0B" className="ml-2">{chip}</Typography>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      {/* Recommended Section */}
      <View className="mt-8">
        <View className="flex-row justify-between items-center px-4 mb-4">
          <Typography variant="semibold" size={16}>Recommended for you</Typography>
          <TouchableOpacity className="flex-row items-center">
            <Typography size={13} color="#6B6B6B">See all</Typography>
            <ChevronRight size={16} color="#6B6B6B" />
          </TouchableOpacity>
        </View>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={{ paddingHorizontal: 16 }}
        >
          <View className="flex-row gap-3">
            {PROFESSIONALS.map((pro) => (
              <View
                key={pro.id}
                className="w-72 bg-white rounded-3xl overflow-hidden border border-[#F0F0F0]"
              >
                <View className="relative">
                  <Image
                    source={{ uri: pro.image }}
                    style={{ width: "100%", height: 180 }}
                    contentFit="cover"
                  />
                  <View className="absolute top-3 left-3 bg-white/90 px-2 py-1 rounded-full border border-[#F0F0F0]">
                    <Typography size={10} variant="medium">{pro.status}</Typography>
                  </View>
                  <TouchableOpacity className="absolute top-3 right-3 w-8 h-8 bg-black/20 rounded-full items-center justify-center">
                    <Heart size={16} color="#FFFFFF" />
                  </TouchableOpacity>
                  <View className="absolute bottom-3 left-3 bg-white px-2 py-1 rounded-full flex-row items-center border border-[#F0F0F0]">
                    <Star size={12} color="#FFD700" fill="#FFD700" />
                    <Typography size={10} variant="semibold" className="ml-1">{pro.rating}</Typography>
                  </View>
                </View>

                <View className="p-4">
                  <View className="flex-row justify-between items-start">
                    <View>
                      <Typography variant="semibold" size={16}>{pro.name}</Typography>
                      <View className="flex-row items-center mt-1">
                        <Typography size={12} color="#6B6B6B">{pro.role}</Typography>
                        <View className="mx-1.5 w-1 h-1 rounded-full bg-[#D9D9D9]" />
                        <View className="bg-[#FFF8F0] px-2 py-0.5 rounded-full border border-[#FFE8CC]">
                          <Typography size={10} color="#A88B7E" variant="medium">Top Rated</Typography>
                        </View>
                      </View>
                    </View>
                  </View>

                  <View className="flex-row items-center mt-3">
                    <MapPin size={14} color="#6B6B6B" />
                    <Typography size={12} color="#6B6B6B" className="ml-1">{pro.location} • {pro.distance}</Typography>
                  </View>

                  <View className="flex-row items-center mt-2 bg-[#F9F5F2] p-2 rounded-xl">
                    <Clock size={14} color="#A88B7E" />
                    <Typography size={11} color="#6B6B6B" className="ml-2">Next available:</Typography>
                    <Typography size={11} variant="medium" className="ml-1">{pro.time}</Typography>
                  </View>

                  <View className="flex-row justify-between items-center mt-4">
                    <View>
                      <Typography size={11} color="#6B6B6B">From</Typography>
                      <Typography variant="semibold" size={16}>CHF {pro.price}</Typography>
                    </View>
                    <TouchableOpacity
                      className="bg-[#0B0B0B] px-4 py-2.5 rounded-xl"
                      onPress={() => router.push("/(root)/provider-profile")}
                    >
                      <Typography color="#FFFFFF" size={12} variant="semibold">View Profile</Typography>
                    </TouchableOpacity>
                  </View>
                </View>
              </View>
            ))}
          </View>
        </ScrollView>
      </View>

      {/* Trust Banner */}
      <View className="px-4 mt-8 mb-10">
        <View className="bg-[#F9F5F2] p-4 rounded-3xl flex-row items-center border border-[#E5DCD5]">
          <View className="w-12 h-12 bg-white rounded-full items-center justify-center border border-[#E5DCD5]">
            <Star size={24} color="#A88B7E" />
          </View>
          <View className="flex-1 ml-4">
            <Typography variant="semibold" size={14}>Trusted professionals. At your home.</Typography>
            <Typography size={11} color="#6B6B6B" className="mt-0.5">
              All freelancers are verified, rated and reviewed by real customers.
            </Typography>
          </View>
          <TouchableOpacity className="bg-white px-3 py-2 rounded-xl border border-[#E5DCD5]">
            <Typography size={12} variant="semibold">Learn more</Typography>
          </TouchableOpacity>
        </View>
      </View>
    </ScrollView>
  );
};

export default AtHomeView;
