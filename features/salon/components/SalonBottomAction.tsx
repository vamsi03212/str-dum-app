import React from "react";
import { View, TouchableOpacity } from "react-native";
import { ArrowLeft } from "lucide-react-native";
import Typography from "@/common/components/Typography";

interface SalonBottomActionProps {
  selectedCount: number;
  onBook: () => void;
}

const SalonBottomAction: React.FC<SalonBottomActionProps> = ({ selectedCount, onBook }) => {
  return (
    <View className="p-6 bg-[#F7F4F2] border-t border-[#E5DCD5]">
      <TouchableOpacity
        className="bg-primary w-full py-4 rounded-2xl items-center flex-row justify-center"
        onPress={onBook}
      >
        <Typography color="#FFFFFF" variant="bold" size={16}>
          Book Appointment {selectedCount > 0 ? `(${selectedCount})` : ""}
        </Typography>
        <View className="ml-2">
          <ArrowLeft size={18} color="#FFF" style={{ transform: [{ rotate: '180deg' }] }} />
        </View>
      </TouchableOpacity>
    </View>
  );
};

export default SalonBottomAction;
