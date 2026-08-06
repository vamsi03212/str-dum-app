import React from "react";
import { TouchableOpacity, View } from "react-native";
import Typography from "./Typography";

interface SectionHeaderProps {
  title: string;
  onViewAllPress?: () => void;
  className?: string;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  title,
  onViewAllPress,
  className = "",
}) => {
  return (
    <View className={`flex-row justify-between items-center ${className}`}>
      <Typography variant="bold" size={15} color="#2D2D2D">
        {title}
      </Typography>
      {onViewAllPress && (
        <TouchableOpacity onPress={onViewAllPress}>
          <Typography size={12} color="#BBAEA5" variant="semibold">
            View All
          </Typography>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default SectionHeader;
