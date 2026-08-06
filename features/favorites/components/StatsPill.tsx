import React from "react";
import { View } from "react-native";
import { ms, s, vs } from "react-native-size-matters";
import Typography from "@/common/components/Typography";

interface StatsPillProps {
  count: number;
}

const StatsPill: React.FC<StatsPillProps> = ({ count }) => (
  <View className="px-5 mb-4 mt-2 flex-row items-center gap-x-2">
    <View className="bg-[#BBAEA5] rounded-full px-3 py-1">
      <Typography variant="semibold" size={12} color="#FFFFFF">
        {count} saved
      </Typography>
    </View>
    <Typography variant="regular" size={13} className="text-[#6B6B6B]">
      · sorted by recently added
    </Typography>
  </View>
);

export default StatsPill;
