import React from "react";
import { View, TouchableOpacity } from "react-native";
import { Image } from "expo-image";
import { Plus } from "lucide-react-native";
import Typography from "@/common/components/Typography";

interface ProductProps {
  name: string;
  price: string;
  image: string;
}

const SalonProductCard: React.FC<ProductProps> = ({ name, price, image }) => {
  return (
    <View className="bg-[#FFFFFF] rounded-2xl p-3 mb-4 w-[48%] border border-[#E5DCD5]">
      <Image 
        source={{ uri: image }}
        style={{ width: "100%", height: 135, borderRadius: 12 }}
        contentFit="cover"
      />
      <Typography variant="semibold" size={13} className="mt-2 text-text-primary" numberOfLines={1}>
        {name}
      </Typography>
      <View className="flex-row justify-between items-center mt-2">
        <Typography variant="semibold" size={14} color="#0B0B0B">
          ${price}
        </Typography>
        <TouchableOpacity className="bg-secondary p-1 rounded-md">
          <Plus size={16} color="#0B0B0B" />
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default SalonProductCard;
