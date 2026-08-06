import React from "react";
import { View, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Star, Heart, MapPin, Zap } from "lucide-react-native";
import Typography from "@/common/components/Typography";

interface FreelancerCardProps {
  id: string;
  name: string;
  specialty: string;
  image: string;
  rating: number;
  reviews: number;
  distance: string;
  bookedTimes: string;
  price: string;
  nextAvailable: string;
  badge?: "Top rated" | "Available today" | "Popular";
}

const FreelancerCard: React.FC<FreelancerCardProps> = ({
  name,
  specialty,
  image,
  rating,
  reviews,
  distance,
  bookedTimes,
  price,
  nextAvailable,
  badge,
}) => {
  return (
    <TouchableOpacity
      activeOpacity={0.9}
      className="bg-white rounded-2xl border border-[#E5DCD5] overflow-hidden mr-4"
      style={{ width: 260 }}
    >
      <View className="relative">
        <Image
          source={{ uri: image }}
          style={{ width: "100%", height: 180 }}
          contentFit="cover"
        />
        
        {/* Badge */}
        {badge && (
          <View className="absolute top-3 left-3 flex-row items-center bg-white/90 px-2.5 py-1.5 rounded-full border border-[#E5DCD5]">
            {badge === "Top rated" && <Star size={12} color="#8B7361" fill="#8B7361" />}
            {badge === "Available today" && <Zap size={12} color="#4CAF50" fill="#4CAF50" />}
            {badge === "Popular" && <Typography size={12}>🔥</Typography>}
            <Typography size={10} variant="semibold" color="#2D2D2D" className="ml-1.5 uppercase tracking-tighter">
              {badge}
            </Typography>
          </View>
        )}

        {/* Wishlist */}
        <TouchableOpacity className="absolute top-3 right-3 bg-white/90 w-8 h-8 rounded-full items-center justify-center border border-[#E5DCD5]">
          <Heart size={16} color="#6B6B6B" />
        </TouchableOpacity>
      </View>

      <View className="p-4">
        <Typography variant="bold" size={15} color="#2D2D2D">{name}</Typography>
        <Typography size={13} color="#6B6B6B" className="mb-2">{specialty}</Typography>

        <View className="flex-row items-center mb-1">
          <Star size={14} color="#8B7361" fill="#8B7361" />
          <Typography size={12} variant="bold" color="#2D2D2D" className="ml-1">{rating}</Typography>
          <Typography size={12} color="#BBAEA5" className="ml-0.5">({reviews})</Typography>
          <View className="w-1 h-1 rounded-full bg-[#DBD4CE] mx-2" />
          <MapPin size={12} color="#BBAEA5" />
          <Typography size={12} color="#6B6B6B" className="ml-1">{distance}</Typography>
        </View>

        <Typography size={11} color="#BBAEA5" className="mb-4">Booked {bookedTimes}+ times</Typography>

        <View className="h-[1px] bg-[#F7F4F2] mb-3" />

        <View className="flex-row justify-between items-center">
          <View className="flex-row items-center">
            <Typography size={11} color="#6B6B6B">from </Typography>
            <Typography variant="bold" size={13} color="#2D2D2D">{price}</Typography>
          </View>
          <View className="flex-row items-center">
            <View className="w-1.5 h-1.5 rounded-full bg-[#4CAF50] mr-1.5" />
            <Typography size={11} color="#6B6B6B">Next: {nextAvailable}</Typography>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default FreelancerCard;
