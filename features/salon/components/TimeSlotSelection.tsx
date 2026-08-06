import React from "react";
import { View, TouchableOpacity } from "react-native";
import Typography from "@/common/components/Typography";

interface TimeSlotSelectionProps {
  slots: { [key: string]: string[] };
  selectedTime: string;
  onSelectTime: (time: string) => void;
}

const TimeSlotSelection: React.FC<TimeSlotSelectionProps> = ({ slots, selectedTime, onSelectTime }) => {
  return (
    <View className="mt-8 px-4 mb-10">
      <Typography variant="semibold" size={17} className="mb-4">Available Slots</Typography>
      
      {Object.entries(slots).map(([period, times]) => (
        <View key={period} className="mb-6">
          <Typography 
            variant="medium" 
            size={13} 
            color="#6B6B6B" 
            className="capitalize mb-3"
          >
            {period}
          </Typography>
          <View className="flex-row flex-wrap gap-4">
            {times.map((time) => (
              <TouchableOpacity 
                key={time}
                onPress={() => onSelectTime(time)}
                className={`px-6 py-4 rounded-3xl border-2 ${
                  selectedTime === time 
                  ? "bg-primary border-primary" 
                  : "bg-white border-[#F7F4F2]"
                }`}
              >
                <Typography 
                  variant="bold" 
                  size={14}
                  color={selectedTime === time ? "#FFFFFF" : "#0B0B0B"}
                >
                  {time}
                </Typography>
              </TouchableOpacity>
            ))}
          </View>
        </View>
      ))}
    </View>
  );
};

export default TimeSlotSelection;
