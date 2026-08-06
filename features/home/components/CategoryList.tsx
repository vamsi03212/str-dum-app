import Typography from "@/common/components/Typography";
import * as LucideIcons from "lucide-react-native";
import React, { useState } from "react";
import { View, ScrollView, TouchableOpacity } from "react-native";

const CATEGORIES = [
  { id: "1", name: "Hair", icon: "Scissors" },
  { id: "2", name: "Nails", icon: "Hand" },
  { id: "3", name: "Makeup", icon: "Sparkles" },
  { id: "4", name: "Massage", icon: "Flower2" },
  { id: "5", name: "More", icon: "MoreHorizontal" },
];

const CategoryList = () => {
  const [selectedId, setSelectedId] = useState("1");

  return (
    <View className="mt-6">
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={{ paddingHorizontal: 16 }}
      >
        <View className="flex-row gap-5">
          {CATEGORIES.map((item) => {
            const isSelected = item.id === selectedId;
            const IconComponent = LucideIcons[item.icon as keyof typeof LucideIcons] as React.ElementType;

            return (
              <TouchableOpacity
                key={item.id}
                activeOpacity={0.7}
                onPress={() => setSelectedId(item.id)}
                className="items-center"
              >
                <View 
                  className={`w-[68px] h-[68px] rounded-full items-center justify-center mb-2 border ${
                    isSelected 
                      ? "bg-[#8B7361] border-[#8B7361]" 
                      : "bg-white border-[#F0E6DF]"
                  }`}
                  style={!isSelected ? { backgroundColor: "#F9F7F5" } : {}}
                >
                  {IconComponent && (
                    <IconComponent
                      size={26}
                      color={isSelected ? "#FFFFFF" : "#8B7361"}
                      strokeWidth={1.5}
                    />
                  )}
                </View>
                <Typography
                  variant={isSelected ? "semibold" : "medium"}
                  size={12}
                  color={isSelected ? "#2D2D2D" : "#6B6B6B"}
                >
                  {item.name}
                </Typography>
              </TouchableOpacity>
            );
          })}
        </View>
      </ScrollView>
    </View>
  );
};

export default CategoryList;
