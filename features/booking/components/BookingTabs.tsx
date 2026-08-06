import React from "react";
import { View, ScrollView, TouchableOpacity } from "react-native";
import Typography from "@/common/components/Typography";

interface BookingTabsProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

const TABS = ["Upcoming", "Completed", "Cancelled"];

const BookingTabs: React.FC<BookingTabsProps> = ({ activeTab, onTabChange }) => {
  return (
    <View className="bg-[#F7F4F2] pt-4 pb-2">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
      >
        <View className="flex-row gap-3">
          {TABS.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <TouchableOpacity
                key={tab}
                onPress={() => onTabChange(tab)}
                activeOpacity={0.8}
                className={`px-6 py-2.5 rounded-full border ${
                  isActive 
                    ? "bg-[#BBAEA5] border-[#BBAEA5]" 
                    : "bg-white border-[#E5DCD5]"
                }`}
              >
                <Typography
                  variant="bold"
                  size={13}
                  color={isActive ? '#FFFFFF' : '#6B6B6B'}
                >
                  {tab}
                </Typography>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

export default BookingTabs;
