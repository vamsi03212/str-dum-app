import IconButton from "@/common/components/IconButton";
import Typography from "@/common/components/Typography";
import { Image } from "expo-image";
import { Star } from "lucide-react-native";
import React from "react";
import { TouchableOpacity, View } from "react-native";
import { useRouter } from "expo-router";

interface RecommendedCardProps {
  id: string;
  image: string;
  name: string;
  rating: number;
  reviews: number;
  distance: string;
  services?: string;
  onPress?: () => void;
}

const RecommendedCard: React.FC<RecommendedCardProps> = ({
  id,
  image,
  name,
  rating,
  reviews,
  distance,
  services = "Hair • Nails • Facial",
  onPress,
}) => {
  const router = useRouter();

  return (
    <TouchableOpacity
      activeOpacity={0.85}
      className="bg-[#fff] rounded-2xl mr-4 border border-[#E5DCD5] overflow-hidden"
      style={{ width: 200 }}
      onPress={() => router.push({
        pathname: "/salon-detail",
        params: { serviceId: id }
      })}
    >
      <View className="relative">
        <Image
          source={{ uri: image }}
          style={{ width: "100%", height: 150 }}
          contentFit="cover"
        />
        <View className="absolute top-3 right-3 bg-white/90 w-8 h-8 rounded-full items-center justify-center border border-[#E5DCD5] shadow-sm">
          <IconButton
            icon="Heart"
            size={14}
            color="#6B6B6B"
            onPress={() => { }}
          />
        </View>
      </View>

      <View className="p-4 pt-3.5">
        <Typography variant="bold" size={16} color="#2D2D2D" numberOfLines={1}>
          {name}
        </Typography>

        <Typography size={12} color="#9E9189" variant="bold" className="mt-1 lowercase tracking-tight" numberOfLines={1}>
          {services}
        </Typography>

        <View className="flex-row items-center mt-3">
          <View className="flex-row items-center bg-stone-100 px-2 py-1 rounded-lg">
            <Star size={11} color="#BBAEA5" fill="#BBAEA5" />
            <Typography variant="bold" size={11} color="#2D2D2D" className="ml-1">
              {rating}
            </Typography>
          </View>

          <View className="flex-row items-center ml-3">
            <Typography size={11} color="#BBAEA5" variant="bold">
              ({reviews})
            </Typography>
            <View className="w-1 h-1 rounded-full bg-stone-300 mx-2" />
            <Typography size={11} color="#6B6B6B" variant="bold">
              {distance}
            </Typography>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

export default RecommendedCard;
