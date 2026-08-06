import React, { useEffect } from 'react';
import { View, ScrollView, TouchableOpacity, Share } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import {
  Check,
  MapPin,
  Calendar,
  Clock,
  CreditCard,
  Share2,
  CalendarPlus,
  ArrowLeft,
  Send
} from 'lucide-react-native';
import * as Haptics from 'expo-haptics';
import Animated, {
  FadeIn,
  FadeInDown,
  ZoomIn,
  useAnimatedStyle,
  useSharedValue,
  withSpring,
  withDelay
} from 'react-native-reanimated';
import { useRouter } from 'expo-router';
import Typography from '@/common/components/Typography';
import ScreenHeader from '@/common/components/ScreenHeader';
import { ms } from 'react-native-size-matters';
import { BookingReceipt } from '../components/BookingReceipt';
import { useExploreWizardStore } from '../store/useExploreWizardStore';
import { UserCalendarModal } from '../components/UserCalendarModal';

export const BookingSuccessScreen = () => {
  const router = useRouter();
  const { locationType } = useExploreWizardStore();
  const checkScale = useSharedValue(0);
  const [isCalendarOpen, setIsCalendarOpen] = React.useState(false);

  const isHome = locationType === 'home';

  useEffect(() => {
    checkScale.value = withDelay(400, withSpring(1, { damping: 12 }));
    Haptics.notificationAsync(Haptics.NotificationFeedbackType.Success);
  }, []);

  const animatedCheckStyle = useAnimatedStyle(() => ({
    transform: [{ scale: checkScale.value }]
  }));

  const onShare = async () => {
    try {
      await Share.share({
        message: isHome 
          ? 'My appointment request with Maya Beauty Studio is sent! Booked via Stryk.'
          : 'My appointment at Glow Nails Lausanne is confirmed! Booked via Stryk.',
      });
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <SafeAreaView className="flex-1 bg-[#F7F4F2]">
      <StatusBar style="dark" />

      {/* Header */}
      <ScreenHeader
        title="Success"
        onBack={() => router.navigate('/explore')}
        useSafeArea={false}
      />

      <ScrollView
        className="flex-1 px-6"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingTop: 10, paddingBottom: 40 }}
      >
        {/* Success Animation Area */}
        <View className="items-center mb-6 mt-4">
          <Animated.View
            style={animatedCheckStyle}
            className="w-20 h-20 rounded-full bg-[#8C4A1D] items-center justify-center mb-4"
          >
            {isHome ? (
              <Send size={32} color="#FFFFFF" className="ml-1" />
            ) : (
              <Check size={36} color="#FFFFFF" strokeWidth={3} />
            )}
          </Animated.View>

          <Animated.View entering={FadeInDown.delay(600).duration(800)}>
            <Typography variant="bold" size={ms(28)} className="text-black text-center">
              {isHome ? 'Request sent!' : "You're all set!"}
            </Typography>
            <Typography variant="regular" size={ms(14)} className="text-text-secondary text-center mt-1">
              {isHome 
                ? 'Maya will confirm your booking shortly.' 
                : 'Your appointment is confirmed.'}
            </Typography>
          </Animated.View>
        </View>

        {/* Modular Receipt Component */}
        <BookingReceipt />

        {/* Stryk Points card commented out for demo build */}
        {/* <Animated.View
          entering={FadeInDown.delay(1100).duration(800)}
          className="flex-row items-center justify-between px-5 py-4 rounded-2xl bg-[#FAF2EB] border border-[#F0DDCB] mb-4"
        >
          <View>
            <Typography variant="semibold" size={12} className="text-[#A85A21] uppercase">Stryk Points Earned</Typography>
            <Typography variant="bold" size={18} className="text-black">+75 pts</Typography>
          </View>
          <Typography variant="bold" size={20}>✨</Typography>
        </Animated.View> */}

        {/* Action Buttons */}
        <Animated.View entering={FadeInDown.delay(1300).duration(800)}>
          {/* Add to calendar button commented out for demo build */}
          {/* <TouchableOpacity
            className="bg-[#0B0B0B] rounded-2xl py-4 items-center justify-center mb-3"
            activeOpacity={0.8}
            onPress={() => setIsCalendarOpen(true)}
          >
            <View className="flex-row items-center">
              <CalendarPlus size={18} color="#FFFFFF" className="mr-2" />
              <Typography variant="semibold" size={16} color="#FFFFFF">
                Add to calendar
              </Typography>
            </View>
          </TouchableOpacity> */}

          <TouchableOpacity
            onPress={() => router.push('/my-bookings')}
            className="flex-row bg-white border border-border-color rounded-2xl py-4 items-center justify-center"
            activeOpacity={0.7}
          >
            <Typography variant="semibold" size={16} className="text-black">
              View my booking
            </Typography>
          </TouchableOpacity>
        </Animated.View>
      </ScrollView>

      <UserCalendarModal 
        open={isCalendarOpen} 
        onClose={() => setIsCalendarOpen(false)} 
      />
    </SafeAreaView>
  );
};

export default BookingSuccessScreen;
