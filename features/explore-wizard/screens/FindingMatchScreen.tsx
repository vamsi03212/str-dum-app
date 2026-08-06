import { useFocusEffect, useRouter } from 'expo-router';
import React, { useCallback, useRef } from 'react';
import { View, TouchableOpacity, Image, Animated, Easing } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { ChevronLeft, Check } from 'lucide-react-native';
import Typography from '@/common/components/Typography';
import ScreenHeader from '@/common/components/ScreenHeader';
import { useExploreWizardStore } from '../store/useExploreWizardStore';

const CHECKLIST_ITEMS = [
  'Checking availability',
  'Finding top matches',
  'Preparing recommendations',
];

// import { useExploreMatches } from '../hooks/useExploreMatches'; // commented out for demo build

export const FindingMatchScreen = () => {
  const router = useRouter();
  const { locationType } = useExploreWizardStore();
  // const { fetchMatches } = useExploreMatches(); // commented out for demo build

  // Animations
  const spinValue = useRef(new Animated.Value(0)).current;
  const fadeAnim1 = useRef(new Animated.Value(0)).current;
  const fadeAnim2 = useRef(new Animated.Value(0)).current;
  const fadeAnim3 = useRef(new Animated.Value(0)).current;

  useFocusEffect(
    useCallback(() => {
      let isActive = true;

      // Reset animations
      spinValue.setValue(0);
      fadeAnim1.setValue(0);
      fadeAnim2.setValue(0);
      fadeAnim3.setValue(0);

      // Spinning ring
      const spinAnimation = Animated.loop(
        Animated.timing(spinValue, {
          toValue: 1,
          duration: 2000,
          easing: Easing.linear,
          useNativeDriver: true,
        })
      );
      spinAnimation.start();

      // Sequential checklist fade-in, then navigate — no API call
      const checklistAnimation = Animated.sequence([
        Animated.delay(800),
        Animated.timing(fadeAnim1, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.delay(1000),
        Animated.timing(fadeAnim2, { toValue: 1, duration: 400, useNativeDriver: true }),
        Animated.delay(1000),
        Animated.timing(fadeAnim3, { toValue: 1, duration: 400, useNativeDriver: true }),
      ]);

      checklistAnimation.start(() => {
        if (!isActive) return;
        setTimeout(() => {
          if (isActive) router.replace('/explore/top-matches');
        }, 500);
      });

      return () => {
        isActive = false;
        spinAnimation.stop();
        checklistAnimation.stop();
      };
    }, [router])
  );

  const spin = spinValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '360deg'],
  });

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-[#F7F4F2]">
      <StatusBar style="dark" />

      {/* Header */}
      <View className="px-6 pt-4 pb-2 bg-transparent z-10">
        <TouchableOpacity
          onPress={() => router.navigate('/explore/schedule')}
          className="w-10 h-10 bg-white rounded-full items-center justify-center border border-border-color"
        >
          <ChevronLeft size={22} color="#0B0B0B" strokeWidth={2.5} />
        </TouchableOpacity>
      </View>

      <View className="flex-1 items-center justify-center px-8 -mt-10">
        {/* Title */}
        <Typography variant="bold" size={26} className="text-black text-center leading-tight mb-12">
          {locationType === 'home' ? 'Finding your\nperfect professional...' : 'Finding your\nperfect match...'}
        </Typography>

        {/* Animated Circle Avatar */}
        <View className="items-center justify-center mb-16 relative">
          {/* Static background circle placeholder to mimic image reference */}
          <View className="w-[180px] h-[180px] rounded-full bg-[#FAF2EB] absolute" />
          
          {/* Animated Spinner Ring */}
          <Animated.View 
            style={{ 
              transform: [{ rotate: spin }],
              width: 190,
              height: 190,
              borderRadius: 95,
              borderWidth: 4,
              borderColor: '#FAF2EB',
              borderTopColor: '#C49B7A', // Highlight slice of the ring
              position: 'absolute'
            }} 
          />

          {/* Central Image */}
          <View className="w-[160px] h-[160px] rounded-full overflow-hidden border-4 border-white bg-white">
            {locationType === 'home' ? (
              <Image 
                source={{ uri: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&q=80' }} 
                className="w-full h-full"
                resizeMode="cover"
              />
            ) : (
              <Image 
                source={require('@/assets/images/at-home.png')} 
                className="w-full h-full"
                resizeMode="cover"
              />
            )}
          </View>
        </View>

        {/* Animated Checklist */}
        <View className="w-full pl-6 space-y-6">
          <Animated.View style={{ opacity: fadeAnim1 }} className="flex-row items-center mb-6">
            <Check size={18} color="#0B0B0B" strokeWidth={3} />
            <Typography variant="medium" size={15} className="text-text-secondary ml-4">
              {CHECKLIST_ITEMS[0]}
            </Typography>
          </Animated.View>

          <Animated.View style={{ opacity: fadeAnim2 }} className="flex-row items-center mb-6">
            <Check size={18} color="#0B0B0B" strokeWidth={3} />
            <Typography variant="medium" size={15} className="text-text-secondary ml-4">
              {CHECKLIST_ITEMS[1]}
            </Typography>
          </Animated.View>

          <Animated.View style={{ opacity: fadeAnim3 }} className="flex-row items-center mb-6">
            <Check size={18} color="#0B0B0B" strokeWidth={3} />
            <Typography variant="medium" size={15} className="text-text-secondary ml-4">
              {CHECKLIST_ITEMS[2]}
            </Typography>
          </Animated.View>
        </View>
      </View>

      {/* Bottom Pill */}
      <View className="px-6 pb-10">
        <View className="bg-[#FAF2EB] rounded-2xl py-5 px-4 items-center justify-center">
          <Typography variant="medium" size={13} className="text-[#7A5A43]">
            This usually takes less than a minute.
          </Typography>
        </View>
      </View>

    </SafeAreaView>
  );
};
