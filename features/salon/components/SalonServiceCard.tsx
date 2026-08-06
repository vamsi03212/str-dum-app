import React from "react";
import { View, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Star, Plus, Check } from "lucide-react-native";
import Typography from "@/common/components/Typography";
import { SalonService } from "../types";

interface SalonServiceProps extends SalonService {
  isSelected?: boolean;
  onPress?: () => void;
}

const SalonServiceCard: React.FC<SalonServiceProps> = ({
  name,
  rating,
  reviews,
  duration,
  price,
  image,
  isSelected,
  onPress,
}) => {
  return (
    <TouchableOpacity 
      activeOpacity={0.7}
      onPress={onPress}
      className={`bg-[#FFFFFF] rounded-2xl p-3 mb-4 w-[48%] border ${isSelected ? 'border-primary' : 'border-[#E5DCD5]'}`}
    >
      <Image
        source={{ uri: image }}
        style={{ width: "100%", height: 130, borderRadius: 12 }}
        contentFit="cover"
      />
      <Typography variant="semibold" size={13} className="mt-2 text-text-primary" numberOfLines={2}>
        {name}
      </Typography>

      <View className="flex-row items-center mt-1">
        <Star size={10} color="#FFD700" fill="#FFD700" />
        <Typography size={10} color="#6B6B6B" className="ml-1">
          {rating} ({reviews}) • {duration}
        </Typography>
      </View>

      <View className="flex-row justify-between items-center mt-2">
        <Typography variant="semibold" size={14} color="#0B0B0B">
          ${price}
        </Typography>
        <View className={`${isSelected ? 'bg-primary' : 'bg-primary'} rounded-full w-7 h-7 items-center justify-center`}>
          {isSelected ? (
            <Check size={16} color="#FFFFFF" />
          ) : (
            <Plus size={16} color="#FFFFFF" />
          )}
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default SalonServiceCard;
