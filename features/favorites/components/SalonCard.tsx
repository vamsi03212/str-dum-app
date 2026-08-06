import React, { useState } from "react";
import { View, TouchableOpacity } from "react-native";
import { Heart, MapPin, Star, Clock } from "lucide-react-native";
import { FavoriteItem } from "../types";
import { ms, s, vs } from "react-native-size-matters";
import Typography from "@/common/components/Typography";
import { Image } from "expo-image";

interface SalonCardProps {
  item: FavoriteItem;
  onUnfavorite: (id: string) => void;
  onPress: () => void;
}

const SalonCard: React.FC<SalonCardProps> = ({ item, onUnfavorite, onPress }) => {
  return (
    <TouchableOpacity
      onPress={onPress}
      activeOpacity={0.93}
      className="bg-white rounded-2xl mx-4 mb-4 border border-[#E5E5E5] flex-row overflow-hidden"
      style={{ height: vs(125), shadowOpacity: 0, elevation: 0 }}
    >
      {/* Left Side: Image */}
      <View style={{ width: s(110), height: "100%", position: "relative" }}>
        <Image
          source={item.image}
          style={{ width: "100%", height: "100%" }}
          contentFit="cover"
        />

        {/* Open / Closed badge */}
        <View
          className={`absolute top-2 left-2 rounded-full px-2 py-0.5 flex-row items-center gap-x-1 ${item.openNow ? "bg-white/95" : "bg-black/55"
            }`}
        >
          <View
            className={`w-1.5 h-1.5 rounded-full ${item.openNow ? "bg-[#4CAF50]" : "bg-[#9E9E9E]"
              }`}
          />
          <Typography
            variant="semibold"
            size={9}
            className={item.openNow ? "text-[#0B0B0B]" : "text-white"}
          >
            {item.openNow ? "Open" : "Closed"}
          </Typography>
        </View>
      </View>

      {/* Right Side: Details */}
      <View className="flex-1 p-3 justify-center">
        <View className="flex-row justify-between items-start">
          <View className="flex-1">
            <Typography variant="bold" size={15} className="text-[#0B0B0B]" numberOfLines={1}>
              {item.name}
            </Typography>
            <Typography variant="medium" size={11} className="text-[#6B6B6B]" numberOfLines={1}>
              {item.category}
            </Typography>
          </View>

          <TouchableOpacity
            onPress={() => onUnfavorite(item.id)}
            activeOpacity={0.8}
            className="w-8 h-8 rounded-full bg-[#F7F4F2] items-center justify-center"
          >
            <Heart size={16} color="#E24B4A" fill="#E24B4A" />
          </TouchableOpacity>
        </View>

        {/* Rating & Distance */}
        <View className="flex-row items-center mt-1 gap-x-2">
          <View className="flex-row items-center gap-x-1">
            <Star size={12} color="#BBAEA5" fill="#BBAEA5" />
            <Typography variant="semibold" size={12} className="text-[#0B0B0B]">
              {item.rating}
            </Typography>
          </View>
          <View className="w-1 h-1 rounded-full bg-[#DBD4CE]" />
          <View className="flex-row items-center gap-x-1">
            <MapPin size={11} color="#BBAEA5" />
            <Typography variant="regular" size={11} className="text-[#6B6B6B]">
              {item.distance}
            </Typography>
          </View>
        </View>

        {/* Next Slot */}
        <View className="flex-row items-center gap-x-1 mt-1">
          <Clock size={11} color="#BBAEA5" />
          <Typography variant="regular" size={11} className="text-[#6B6B6B]">
            Next: {item.nextSlot}
          </Typography>
        </View>

        {/* Price & Action */}
        <View className="flex-row justify-between items-center mt-2.5">
          {/* <Typography variant="semibold" size={13} className="text-[#BBAEA5]">
            {item.priceRange}
          </Typography> */}

          <TouchableOpacity
            activeOpacity={0.8}
            className="bg-[#BBAEA5] rounded-lg px-3 py-1.5"
            onPress={onPress}
          >
            <Typography variant="semibold" size={11} color="#FFFFFF">
              Book Now
            </Typography>
          </TouchableOpacity>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default SalonCard;
