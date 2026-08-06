import React from "react";
import { View, TouchableOpacity } from "react-native";
import { ArrowLeft } from "lucide-react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import Typography from "@/common/components/Typography";

interface BookingHeaderProps {
  onBack: () => void;
  title: string;
}

const BookingHeader: React.FC<BookingHeaderProps> = ({ onBack, title }) => {
  return (
    <SafeAreaView edges={["top"]} className="bg-[#F7F4F2]">
      <View className="flex-row items-center px-4 py-4">
        <TouchableOpacity
          onPress={onBack}
          className="w-10 h-10 items-center justify-center rounded-full border border-[#E5DCD5] bg-white"
        >
          <ArrowLeft size={20} color="#0B0B0B" />
        </TouchableOpacity>
        <Typography variant="semibold" size={18} className="flex-1 text-center mr-10">
          {title}
        </Typography>
      </View>
    </SafeAreaView>
  );
};

export default BookingHeader;
