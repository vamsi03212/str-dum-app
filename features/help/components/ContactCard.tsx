import React from "react";
import { TouchableOpacity, View } from "react-native";
import { LucideIcon } from "lucide-react-native";
import Typography from "@/common/components/Typography";

interface ContactCardProps {
  icon: LucideIcon;
  label: string;
  onPress?: () => void;
}

const ContactCard: React.FC<ContactCardProps> = ({ icon: Icon, label, onPress }) => {
  return (
    <TouchableOpacity 
      onPress={onPress}
      activeOpacity={0.8}
      className="flex-1 bg-white p-5 rounded-2xl items-center border border-border-color"
    >
      <View className="w-12 h-12 rounded-full bg-[#F7F4F2] items-center justify-center border border-[#E5DCD5] mb-3">
        <Icon size={22} color="#BBAEA5" strokeWidth={2} />
      </View>
      <Typography variant="bold" size={13} color="#2D2D2D">{label}</Typography>
    </TouchableOpacity>
  );
};

export default ContactCard;
