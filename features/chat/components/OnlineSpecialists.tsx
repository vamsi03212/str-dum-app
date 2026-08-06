import React from "react";
import { View, ScrollView, TouchableOpacity } from "react-native";
import Typography from "@/common/components/Typography";

const SPECIALISTS = [
  { id: "1", name: "Jessica", initials: "JA", color: "#D4C9C1" },
  { id: "2", name: "Marcus", initials: "ML", color: "#B8C5D6" },
  { id: "3", name: "Broadway", initials: "BB", color: "#D6D1C1" },
];

const OnlineSpecialists = () => {
  return (
    <View className="mt-2">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 24 }}
      >
        <View className="flex-row gap-5">
          {SPECIALISTS.map((item) => (
            <TouchableOpacity key={item.id} className="items-center">
              <View className="relative">
                <View
                  className="w-16 h-16 rounded-full items-center justify-center border-2 border-white shadow-sm"
                  style={{ backgroundColor: item.color }}
                >
                  <Typography variant="bold" size={18} color="#FFF">{item.initials}</Typography>
                </View>
                <View className="absolute bottom-0 right-0 w-4 h-4 bg-green-500 rounded-full border-2 border-[#F7F4F2]" />
              </View>
              <Typography size={11} color="#6B6B6B" variant="medium" className="mt-2">{item.name}</Typography>
            </TouchableOpacity>
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

export default OnlineSpecialists;
