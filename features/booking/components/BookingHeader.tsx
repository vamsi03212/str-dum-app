import React from "react";
import { View } from "react-native";
import { Search } from "lucide-react-native";
import Typography from "@/common/components/Typography";
import IconButton from "@/common/components/IconButton";

interface BookingHeaderProps {
  count: number;
}

const BookingHeader: React.FC<BookingHeaderProps> = ({ count }) => {
  return (
    <View className="flex-row items-center justify-between px-6 pt-14 pb-4  border-[#F0F0F0]">
      <View className="flex-row items-center gap-2">
        <Typography variant="semibold" size={20} className="text-text-primary">My Bookings</Typography>
        <View className="bg-secondary px-2.5 py-0.5 rounded-full border border-border-color">
          <Typography variant="bold" size={12} color="#0B0B0B">{count}</Typography>
        </View>
      </View>

      {/* <IconButton
        icon="Search"
        onPress={() => { }}
        size={20}
        className="bg-secondary/50 rounded-full"
      /> */}
    </View>
  );
};

export default BookingHeader;
