import React from 'react';
import { View, ScrollView, TouchableOpacity, TextInput, Platform } from 'react-native';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { StatusBar } from 'expo-status-bar';
import { useRouter } from 'expo-router';
import Typography from '@/common/components/Typography';
import ScreenHeader from '@/common/components/ScreenHeader';
import IconButton from '@/common/components/IconButton';
import { DateSelection } from '../components/DateSelection';
import { TimeSelection } from '../components/TimeSelection';
import { WizardFooter } from '../components/WizardFooter';
import { useExploreWizardStore } from '../store/useExploreWizardStore';

import { ChevronLeft } from 'lucide-react-native';
import { sanitizeInput } from '@/common/utils/sanitize';

export const ScheduleSelectionScreen = () => {
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const { 
    selectedDate, 
    setSelectedDate, 
    selectedTimes, 
    toggleTimeSelection,
    latitude,
    specialRequests,
    setSpecialRequests
  } = useExploreWizardStore();

  const handleSpecialRequestsChange = (text: string) => {
    const sanitized = sanitizeInput(text);
    setSpecialRequests(sanitized);
  };

  const handleContinue = () => {
    router.navigate('/explore/finding-match');
  };

  return (
    <SafeAreaView edges={['top']} className="flex-1 bg-[#F7F4F2]">
      <StatusBar style="dark" />

      {/* Header */}
      <ScreenHeader
        title="Pick a schedule"
        onBack={() => router.navigate('/explore')}
        useSafeArea={false}
      />

      <ScrollView
        className="flex-1 px-6 mt-4"
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ paddingBottom: 40 }}
        keyboardShouldPersistTaps="handled"
      >
        <View>
          <DateSelection />

          <View className="mb-4">
            <Typography variant="semibold" size={15} className="text-black">
              What time works best?
            </Typography>
            <Typography variant="regular" size={13} className="text-text-secondary mt-0.5">
              Select up to 2 options
            </Typography>
          </View>

          <TimeSelection />

          {/* Optional Special Requests */}
          <View className="mt-6 mb-4">
            <Typography variant="semibold" size={15} className="text-black mb-3">
              Any special requests? (Optional)
            </Typography>
            <TextInput
              className="w-full bg-white border border-border-color rounded-2xl px-4 py-4 text-black text-[15px] font-inter-medium min-h-[120px]"
              placeholder="e.g. Please ring the doorbell, allergies..."
              placeholderTextColor="#6B6B6B"
              multiline
              textAlignVertical="top"
              value={specialRequests}
              onChangeText={handleSpecialRequestsChange}
              maxLength={500}
            />
          </View>
        </View>
      </ScrollView>

      <View 
        className="px-6 bg-[#F7F4F2] border-t border-[#E5E5E5]/50"
        style={{ paddingBottom: Math.max(insets.bottom, 24), paddingTop: 16 }}
      >
        <WizardFooter
          pointsText="+75 pts"
          onPress={handleContinue}
        />
      </View>
    </SafeAreaView>
  );
};
