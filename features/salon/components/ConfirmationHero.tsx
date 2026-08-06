import React, { useEffect } from "react";
import { View } from "react-native";
import { ChevronDown } from "lucide-react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withDelay,
  withRepeat,
  withSequence,
  Easing,
} from "react-native-reanimated";
import Typography from "@/common/components/Typography";

const ConfirmationHero = () => {
  const textOpacity = useSharedValue(0);
  const textY = useSharedValue(24);
  const indicatorOpacity = useSharedValue(0);
  const indicatorY = useSharedValue(8);

  useEffect(() => {
    textOpacity.value = withDelay(400, withTiming(1, { duration: 700 }));
    textY.value = withDelay(400, withSpring(0, { damping: 18 }));

    indicatorOpacity.value = withDelay(1800, withTiming(1, { duration: 600 }));
    indicatorY.value = withDelay(
      1800,
      withRepeat(
        withSequence(
          withTiming(0, { duration: 0 }),
          withTiming(6, { duration: 700, easing: Easing.inOut(Easing.sin) }),
          withTiming(0, { duration: 700, easing: Easing.inOut(Easing.sin) })
        ),
        -1
      )
    );
  }, []);

  const textStyle = useAnimatedStyle(() => ({
    opacity: textOpacity.value,
    transform: [{ translateY: textY.value }],
  }));

  const indicatorStyle = useAnimatedStyle(() => ({
    opacity: indicatorOpacity.value,
    transform: [{ translateY: indicatorY.value }],
  }));

  return (
    <>
      <Animated.View style={textStyle} className="items-center mt-12 px-8">
        <View className="flex-row items-center gap-2 bg-stone-200/50 px-4 py-1.5 rounded-full mb-4">
          <View className="w-1.5 h-1.5 rounded-full bg-stone-400" />
          <Typography variant="bold" size={10} color="#BBAEA5" className="uppercase tracking-[1.1px]">Booking Confirmed</Typography>
        </View>

        <Typography variant="bold" size={34} className="text-center leading-[40px] mb-3">You're all{"\n"}set!</Typography>
        <Typography size={14} color="#9E9189" className="text-center leading-[22px] max-w-[270px]">
          Your salon booking has been confirmed. A receipt has been sent to your email.
        </Typography>
      </Animated.View>

      <Animated.View style={indicatorStyle} className="absolute bottom-9 flex-row items-center gap-1.5">
        <Typography variant="medium" size={12} color="#9E9189" className="tracking-[0.3px]">View details</Typography>
        <ChevronDown size={14} color="#9E9189" />
      </Animated.View>
    </>
  );
};

export default ConfirmationHero;
