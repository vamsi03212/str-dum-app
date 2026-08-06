import React from "react";
import { View } from "react-native";
import { Calendar as CalendarIcon } from "lucide-react-native";
import Typography from "@/common/components/Typography";

interface SelectedService {
  id: string;
  name: string;
  price: string;
}

interface SalonSummaryProps {
  salonName: string;
  selectedServices: SelectedService[];
  totalPrice: number;
}

const SalonSummary: React.FC<SalonSummaryProps> = ({ salonName, selectedServices, totalPrice }) => {
  return (
    <View className="px-4 py-4">
      <View className="bg-white p-5 rounded-3xl border border-[#E5DCD5]">
        <View className="flex-row items-center mb-4 pb-4 border-b border-[#F7F4F2]">
          <View className="w-12 h-12 bg-[#F7F4F2] rounded-2xl items-center justify-center">
            <CalendarIcon size={24} color="#BBAEA5" />
          </View>
          <View className="ml-4 flex-1">
            <Typography variant="bold" size={18}>{salonName}</Typography>
            <Typography size={12} color="#6B6B6B">Booking Summary</Typography>
          </View>
        </View>

        <View className="gap-3">
          {selectedServices?.map((service) => (
            <View key={service.id} className="flex-row justify-between items-center">
              <Typography size={14} color="#0B0B0B" variant="medium">{service.name}</Typography>
              <Typography size={14} color="#BBAEA5" variant="bold">${service.price}</Typography>
            </View>
          ))}
        </View>

        <View className="mt-4 pt-4 border-t border-[#F7F4F2] flex-row justify-between items-center">
          <Typography variant="semibold" size={16}>Total Amount</Typography>
          <Typography variant="bold" size={20} color="#0B0B0B">${totalPrice.toFixed(2)}</Typography>
        </View>
      </View>
    </View>
  );
};

export default SalonSummary;
