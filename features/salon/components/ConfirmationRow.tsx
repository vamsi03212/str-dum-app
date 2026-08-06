import React, { useEffect } from "react";
import { View } from "react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withDelay,
} from "react-native-reanimated";
import Typography from "@/common/components/Typography";

interface ConfirmationRowProps {
  icon: any;
  label: string;
  value: string;
  delay: number;
  isLast?: boolean;
}

const ConfirmationRow: React.FC<ConfirmationRowProps> = ({
  icon: Icon,
  label,
  value,
  delay,
  isLast = false,
}) => {
  const opacity = useSharedValue(0);
  const x = useSharedValue(-16);

  useEffect(() => {
    opacity.value = withDelay(delay, withTiming(1, { duration: 450 }));
    x.value = withDelay(delay, withSpring(0, { damping: 18, stiffness: 140 }));
  }, []);

  const style = useAnimatedStyle(() => ({
    opacity: opacity.value,
    transform: [{ translateX: x.value }],
  }));

  return (
    <Animated.View style={style}>
      <View className={`flex-row items-center py-4 ${!isLast ? "border-b border-stone-200" : ""}`}>
        <View className="w-9 h-9 rounded-xl bg-stone-100 items-center justify-center">
          <Icon size={15} color="#BBAEA5" />
        </View>
        <View className="flex-1 ml-4">
          <Typography 
            variant="bold" 
            size={10} 
            color="#BBAEA5" 
            className="uppercase tracking-[0.9px] mb-0.5"
          >
            {label}
          </Typography>
          <Typography variant="semibold" size={14} color="#2D2D2D">
            {value}
          </Typography>
        </View>
      </View>
    </Animated.View>
  );
};

export default ConfirmationRow;
