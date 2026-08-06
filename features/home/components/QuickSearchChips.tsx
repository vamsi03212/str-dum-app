import React from "react";
import { View, TouchableOpacity } from "react-native";
import { MapPin, Tag, Star, ChevronRight } from "lucide-react-native";
import Typography from "@/common/components/Typography";

const SEARCH_LINKS = [
  { label: "Haircut near me", icon: MapPin, badge: "Use my location" },
  { label: "Nail extensions under CHF 100", icon: Tag, badge: "Popular" },
  { label: "Top salons in Zurich", icon: Star, badge: "Top rated" },
];

const QuickSearchLinks = () => {
  return (
    <View className="px-4 mt-3">
      <View className="bg-white rounded-2xl border border-[#E5DCD5] overflow-hidden">
        {SEARCH_LINKS.map((link, idx) => (
          <View key={idx}>
            <TouchableOpacity
              activeOpacity={0.7}
              className="flex-row items-center justify-between py-4 px-4"
            >
              <View className="flex-row items-center flex-1">
                <View className="w-9 h-9 rounded-full bg-[#FAF7F5] items-center justify-center mr-3 border border-[#F0E6DF]">
                  <link.icon size={18} color="#8B7361" strokeWidth={1.5} />
                </View>
                <Typography size={14} variant="medium" color="#2D2D2D">
                  {link.label}
                </Typography>
              </View>

              <View className="flex-row items-center">
                {link.badge && (
                  <View className="bg-[#FEF1E9] px-3 py-1.5 rounded-full mr-2">
                    <Typography size={10} color="#C07C5F" variant="semibold">
                      {link.badge}
                    </Typography>
                  </View>
                )}
                <ChevronRight size={18} color="#DBD4CE" />
              </View>
            </TouchableOpacity>
            {idx < SEARCH_LINKS.length - 1 && (
              <View className="h-[0.5px] bg-[#E5DCD5] mx-4" />
            )}
          </View>
        ))}
      </View>
    </View>
  );
};

export default QuickSearchLinks;
