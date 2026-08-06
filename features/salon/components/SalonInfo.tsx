import React from "react";
import { View } from "react-native";
import { MapPin, Star, Clock, ChevronRight } from "lucide-react-native";
import Typography from "@/common/components/Typography";

interface SalonInfoProps {
  name: string;
  address: string;
  rating: string;
  reviews: string;
  hours: string;
  priceRange: string;
}

const SalonInfo: React.FC<SalonInfoProps> = ({ name, address, rating, reviews, hours, priceRange }) => {
  return (
    <View className="px-4 py-6">
      <Typography variant="bold" size={24}>{name}</Typography>

      <View className="flex-row items-center mt-2">
        <MapPin size={14} color="#6B6B6B" />
        <Typography size={13} color="#6B6B6B" className="ml-1 flex-1" numberOfLines={1}>
          {address}
        </Typography>
      </View>

      <View className="flex-row items-center mt-3 gap-3">
        <View className="flex-row items-center">
          <Star size={14} color="#FFD700" fill="#FFD700" />
          <Typography variant="semibold" size={14} className="ml-1">{rating}</Typography>
          <Typography size={13} color="#6B6B6B" className="ml-0.5">({reviews})</Typography>
          <ChevronRight size={14} color="#6B6B6B" />
        </View>
        <View className="w-1 h-1 rounded-full bg-[#D9D9D9]" />
        <View className="flex-row items-center">
          <Clock size={14} color="#6B6B6B" />
          <Typography size={13} color="#6B6B6B" className="ml-1">{hours}</Typography>
        </View>
        <View className="w-1 h-1 rounded-full bg-[#D9D9D9]" />
        <Typography size={13} color="#6B6B6B">{priceRange}</Typography>
      </View>
    </View>
  );
};

export default SalonInfo;
