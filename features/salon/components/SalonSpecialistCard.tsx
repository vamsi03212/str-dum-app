import React from "react";
import { View, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Star } from "lucide-react-native";
import Typography from "@/common/components/Typography";

import { useRouter } from "expo-router";

interface SpecialistProps {
  name: string;
  role: string;
  rating: string;
  image: string;
}

const SalonSpecialistCard: React.FC<SpecialistProps> = ({ name, role, rating, image }) => {
  const router = useRouter();
  return (
    <TouchableOpacity 
      className="bg-[#FFFFFF] p-4 rounded-2xl border border-[#E5DCD5] mb-4 w-[48%] items-center"
      activeOpacity={0.8}
    >
      <View className="relative">
        <Image 
          source={{ uri: image }}
          style={{ width: 95, height: 95, borderRadius: 16 }}
          contentFit="cover"
        />
        <View className="absolute -bottom-2 -right-2 bg-white px-2 py-0.5 rounded-lg border border-[#E5DCD5] flex-row items-center">
          <Star size={10} color="#BBAEA5" fill="#BBAEA5" />
          <Typography variant="bold" size={10} className="ml-1">{rating}</Typography>
        </View>
      </View>
      
      <View className="mt-4 items-center">
        <Typography variant="bold" size={15} className="text-center">{name}</Typography>
        <Typography size={12} color="#6B6B6B" className="mt-1 text-center">{role}</Typography>
      </View>
      
      <TouchableOpacity className="mt-3 bg-white px-4 py-1.5 rounded-full border border-border-color">
         <Typography variant="semibold" size={11} color="#0B0B0B">View Profile</Typography>
      </TouchableOpacity>
    </TouchableOpacity>
  );
};

export default SalonSpecialistCard;
