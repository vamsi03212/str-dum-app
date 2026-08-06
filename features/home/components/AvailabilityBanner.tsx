import React from "react";
import { View, TouchableOpacity } from "react-native";
import { Clock, ChevronRight } from "lucide-react-native";
import Typography from "@/common/components/Typography";

const AvailabilityBanner = () => {
  return (
    <View className="px-4 mt-8">
      <TouchableOpacity
        activeOpacity={0.8}
        className="flex-row items-center justify-between bg-[#FAF7F5] p-4 rounded-2xl border border-[#E5DCD5]"
      >
        <View className="flex-row items-center flex-1">
          <View className="w-12 h-12 rounded-full bg-white items-center justify-center border border-[#E0D5CD] mr-3">
            <Clock size={24} color="#8B7361" strokeWidth={1.5} />
          </View>
          <View className="flex-1 mr-2">
            <Typography variant="bold" size={15} color="#2D2D2D">Available today</Typography>
            <Typography size={11} color="#6B6B6B" numberOfLines={1}>Book professionals with openings today</Typography>
          </View>
        </View>

        <View className="bg-white/90 px-3.5 py-2 rounded-full border border-[#E5DCD5] flex-row items-center">
          <Typography variant="semibold" size={12} color="#2D2D2D">See now</Typography>
          <ChevronRight size={14} color="#2D2D2D" className="ml-1" />
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default AvailabilityBanner;
