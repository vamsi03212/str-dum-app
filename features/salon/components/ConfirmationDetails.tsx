import React, { useEffect } from "react";
import { View, ScrollView, TouchableOpacity, StatusBar } from "react-native";
import { useRouter } from "expo-router";
import { Calendar, Clock, MapPin, User, Ticket, ArrowRight } from "lucide-react-native";
import Animated, {
  useSharedValue,
  useAnimatedStyle,
  withSpring,
  withTiming,
  withDelay,
  Easing,
} from "react-native-reanimated";
import Typography from "@/common/components/Typography";
import ConfirmationRow from "./ConfirmationRow";

const ConfirmationDetails = () => {
  const router = useRouter();
  const containerOpacity = useSharedValue(0);
  const containerY = useSharedValue(30);
  const btn1Scale = useSharedValue(0.9);
  const btn1Opacity = useSharedValue(0);
  const btn2Scale = useSharedValue(0.9);
  const btn2Opacity = useSharedValue(0);
  const barWidth = useSharedValue(0);

  useEffect(() => {
    containerOpacity.value = withTiming(1, { duration: 500 });
    containerY.value = withSpring(0, { damping: 18 });
    barWidth.value = withDelay(700, withTiming(1, { duration: 800, easing: Easing.out(Easing.cubic) }));
    btn1Scale.value = withDelay(1000, withSpring(1, { damping: 12 }));
    btn1Opacity.value = withDelay(1000, withTiming(1, { duration: 300 }));
    btn2Scale.value = withDelay(1150, withSpring(1, { damping: 12 }));
    btn2Opacity.value = withDelay(1150, withTiming(1, { duration: 300 }));
  }, []);

  const containerStyle = useAnimatedStyle(() => ({
    opacity: containerOpacity.value,
    transform: [{ translateY: containerY.value }],
  }));

  const btn1Style = useAnimatedStyle(() => ({
    opacity: btn1Opacity.value,
    transform: [{ scale: btn1Scale.value }],
  }));

  const btn2Style = useAnimatedStyle(() => ({
    opacity: btn2Opacity.value,
    transform: [{ scale: btn2Scale.value }],
  }));

  const barStyle = useAnimatedStyle(() => ({
    width: `${barWidth.value * 100}%`,
  }));

  const CheckSVG = () => (
    <View className="w-[52px] h-[52px] items-center justify-center">
      <View className="absolute w-1 h-[22px] bg-stone-400 rounded-full bottom-3 left-[14px] rotate-45" />
      <View className="absolute w-1 h-[36px] bg-stone-400 rounded-full bottom-2 right-[10px] -rotate-45" />
    </View>
  );

  return (
    <View className="flex-1 bg-[#F7F4F2]">
      <StatusBar barStyle="dark-content" backgroundColor="#F7F4F2" />
      <ScrollView
        className="flex-1"
        contentContainerStyle={{ paddingHorizontal: 24, paddingTop: 56, paddingBottom: 48 }}
        showsVerticalScrollIndicator={false}
      >
        <Animated.View style={containerStyle}>
          <View className="items-center mb-8">
            <View className="w-[52px] h-[52px] rounded-full bg-[#2D2D2D] items-center justify-center mb-4 shadow-lg">
              <CheckSVG />
            </View>
            <Typography variant="bold" size={26} className="text-center">Booking Details</Typography>
          </View>

          <View className="bg-white rounded-[22px] border border-stone-200 px-5 pt-1 shadow-sm">
            <ConfirmationRow icon={Calendar} label="Date" value="Saturday, 18 October 2026" delay={100} />
            <ConfirmationRow icon={Clock} label="Time" value="7:00 PM – 10:00 PM" delay={220} />
            <ConfirmationRow icon={MapPin} label="Venue" value="Broadway Beauty Bar" delay={340} />
            <ConfirmationRow icon={User} label="Specialist" value="Jessica Alba" delay={460} />
            <ConfirmationRow icon={Ticket} label="Total" value="$120.00" delay={580} isLast />

            <View className="h-[3px] bg-stone-100 rounded-full mt-3 mb-1 overflow-hidden">
              <Animated.View style={barStyle} className="h-full bg-stone-400" />
            </View>
          </View>

          <View className="flex-row items-center justify-between mt-4 px-[18px] py-3 bg-stone-200/50 rounded-xl">
            <Typography variant="bold" size={11} color="#BBAEA5" className="uppercase tracking-[0.8px]">Reference</Typography>
            <Typography variant="bold" size={13} color="#2D2D2D">#STR-2026-8841</Typography>
          </View>

          <View className="gap-3 mt-9">
            <Animated.View style={btn1Style}>
              <TouchableOpacity
                className="bg-[#2D2D2D] py-[18px] rounded-full flex-row items-center justify-center gap-2"
                onPress={() => router.replace("/explore")}
                activeOpacity={0.85}
              >
                <Typography color="#F7F4F2" variant="bold" size={15}>Back to Home</Typography>
                <ArrowRight size={16} color="#BBAEA5" />
              </TouchableOpacity>
            </Animated.View>

            <Animated.View style={btn2Style}>
              <TouchableOpacity
                className="bg-transparent py-[18px] rounded-full items-center justify-center border border-stone-300"
                onPress={() => router.replace("/my-bookings")}
                activeOpacity={0.7}
              >
                <Typography color="#2D2D2D" variant="bold" size={15}>My Bookings</Typography>
              </TouchableOpacity>
            </Animated.View>
          </View>
        </Animated.View>
      </ScrollView>
    </View>
  );
};

export default ConfirmationDetails;
