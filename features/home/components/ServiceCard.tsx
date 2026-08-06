import Typography from "@/common/components/Typography";
import * as LucideIcons from "lucide-react-native";
import React from "react";
import { TouchableOpacity, View } from "react-native";

interface ServiceCardProps {
  name: string;
  price: string;
  icon: keyof typeof LucideIcons;
  onPress?: () => void;
}

const ServiceCard: React.FC<ServiceCardProps> = ({
  name,
  price,
  icon,
  onPress,
}) => {
  const IconComponent = LucideIcons[icon] as React.ElementType;

  return (
    <TouchableOpacity
      activeOpacity={0.8}
      className="bg-white rounded-2xl p-3 border border-[#E5DCD5] flex-row items-center mr-3"
      style={{ width: 160 }}
      onPress={onPress}
    >
      <View className="w-10 h-10 rounded-full bg-[#FAF7F5] items-center justify-center mr-3">
        {IconComponent && <IconComponent size={20} color="#8B7361" strokeWidth={1.5} />}
      </View>
      <View className="flex-1">
        <Typography variant="bold" size={13} color="#2D2D2D" numberOfLines={1}>
          {name}
        </Typography>
        <Typography size={10} color="#6B6B6B" className="mt-0.5">
          {price}
        </Typography>
      </View>
    </TouchableOpacity>
  );
};

export default ServiceCard;
