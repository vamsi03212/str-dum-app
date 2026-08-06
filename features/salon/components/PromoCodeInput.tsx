import React from "react";
import { View, TextInput, TouchableOpacity } from "react-native";
import { Ticket } from "lucide-react-native";
import Typography from "@/common/components/Typography";

interface PromoCodeInputProps {
  value: string;
  onChange: (text: string) => void;
  onApply: () => void;
}

const PromoCodeInput: React.FC<PromoCodeInputProps> = ({ value, onChange, onApply }) => {
  return (
    <View className="px-4 py-4">
      <Typography variant="semibold" size={17} className="mb-4">Promo Code</Typography>
      <View className="flex-row items-center p-2 rounded-3xl bg-white border border-[#E5DCD5]">
        <View className="w-10 h-10 items-center justify-center ml-1">
          <Ticket size={20} color="#BBAEA5" />
        </View>
        <TextInput
          placeholder="Enter promo code"
          value={value}
          onChangeText={onChange}
          className="flex-1 px-2 py-2 text-[#0B0B0B] font-medium"
          placeholderTextColor="#6B6B6B"
        />
        <TouchableOpacity 
          onPress={onApply}
          className="bg-primary px-6 py-3 rounded-2xl"
        >
          <Typography color="#FFFFFF" variant="bold" size={14}>Apply</Typography>
        </TouchableOpacity>
      </View>
    </View>
  );
};

export default PromoCodeInput;
