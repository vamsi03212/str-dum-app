import React from "react";
import { View } from "react-native";
import { LucideIcon, Heart } from "lucide-react-native";
import { ms, s, vs } from "react-native-size-matters";
import Typography from "@/common/components/Typography";

interface EmptyStateProps {
  title: string;
  message: string;
  icon?: LucideIcon;
}

const EmptyState: React.FC<EmptyStateProps> = ({ 
  title, 
  message, 
  icon: Icon = Heart 
}) => (
  <View className="flex-1 items-center justify-center px-10 pb-16">
    <View className="w-20 h-20 bg-[#ECE7E1] rounded-full items-center justify-center mb-5">
      <Icon size={34} color="#BBAEA5" strokeWidth={1.5} />
    </View>
    <Typography variant="semibold" size={18} className="text-[#0B0B0B] text-center mb-2">
      {title}
    </Typography>
    <Typography variant="regular" size={14} className="text-[#6B6B6B] text-center leading-5">
      {message}
    </Typography>
  </View>
);

export default EmptyState;
