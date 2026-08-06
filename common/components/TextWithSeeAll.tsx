import React, { FC } from "react";
import { TouchableOpacity, View } from "react-native";
import Typography from "./Typography";

type TextWithSeeAllProps = {
  title: string;
  seeAllText?: string;
  onSeeAllPress?: () => void;
  isDisSeeAll?: boolean;
  className?: string;
};

const TextWithSeeAll: FC<TextWithSeeAllProps> = ({
  title,
  seeAllText = "See all",
  onSeeAllPress,
  isDisSeeAll = true,
  className = "",
}) => {
  return (
    <View className={`flex-row items-center justify-between ${className}`}>
      <Typography
        variant="semibold"
        size={18}
        className="text-text-primary"
      >
        {title}
      </Typography>
      
      {isDisSeeAll && (
        <TouchableOpacity 
          onPress={onSeeAllPress} 
          disabled={!onSeeAllPress}
          activeOpacity={0.7}
        >
          <Typography
            variant="medium"
            size={12}
            className="text-primary"
          >
            {seeAllText}
          </Typography>
        </TouchableOpacity>
      )}
    </View>
  );
};

export default TextWithSeeAll;
