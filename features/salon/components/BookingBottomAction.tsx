import React from "react";
import { View, TouchableOpacity } from "react-native";
import { ArrowLeft } from "lucide-react-native";
import Typography from "@/common/components/Typography";

interface BookingBottomActionProps {
  onConfirm: () => void;
  title: string;
}

const BookingBottomAction: React.FC<BookingBottomActionProps> = ({ onConfirm, title }) => {
  return (
    <View className="p-6 bg-[#F7F4F2] border-t border-[#E5DCD5]">
      <TouchableOpacity 
        activeOpacity={0.8}
        className="bg-primary w-full py-4 rounded-2xl items-center flex-row justify-center"
        onPress={onConfirm}
      >
        <Typography color="#FFFFFF" variant="bold" size={16}>{title}</Typography>
        <View className="ml-2">
           <ArrowLeft size={18} color="#FFF" style={{ transform: [{ rotate: '180deg' }] }} />
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default BookingBottomAction;
