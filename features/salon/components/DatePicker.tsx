import React from "react";
import { View, ScrollView, TouchableOpacity } from "react-native";
import Typography from "@/common/components/Typography";

interface DateItem {
  day: string;
  date: string;
}

interface DatePickerProps {
  dates: DateItem[];
  selectedDate: string;
  onSelectDate: (date: string) => void;
  monthYear: string;
}

const DatePicker: React.FC<DatePickerProps> = ({ dates, selectedDate, onSelectDate, monthYear }) => {
  return (
    <View className="mt-8">
      <View className="flex-row justify-between items-center px-4 mb-4">
        <Typography variant="semibold" size={17}>Select Date</Typography>
        <Typography size={13} color="#6B6B6B" variant="medium">{monthYear}</Typography>
      </View>
      <ScrollView 
        horizontal 
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
      >
        <View className="flex-row gap-4">
          {dates.map((date) => (
            <TouchableOpacity 
              key={date.date}
              onPress={() => onSelectDate(date.date)}
              className={`w-16 h-24 rounded-3xl items-center justify-center border-2 ${
                selectedDate === date.date 
                ? "bg-primary border-primary" 
                : "bg-white border-[#F7F4F2]"
              }`}
            >
              <Typography 
                variant="semibold"
                size={11} 
                color={selectedDate === date.date ? "#FFFFFF" : "#6B6B6B"}
              >
                {date.day.toUpperCase()}
              </Typography>
              <Typography 
                variant="bold" 
                size={22} 
                className="mt-1"
                color={selectedDate === date.date ? "#FFFFFF" : "#0B0B0B"}
              >
                {date.date}
              </Typography>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default DatePicker;
