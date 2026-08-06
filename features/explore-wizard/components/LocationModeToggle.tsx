import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Typography from '@/common/components/Typography';
import { Store, Home } from 'lucide-react-native';

import { useExploreWizardStore } from '../store/useExploreWizardStore';

export const LocationModeToggle = () => {
  const { locationType, setLocationType } = useExploreWizardStore();

  return (
    <View className="flex-row gap-x-4 mb-6">
      <TouchableOpacity
        onPress={() => setLocationType('salon')}
        className={`flex-1 flex-row items-center justify-center py-4 rounded-2xl border ${
          locationType === 'salon' ? 'bg-[#FAF2EB] border-[#F0DDCB]' : 'bg-white border-border-color'
        }`}
      >
        <Store size={20} color={locationType === 'salon' ? '#7A5A43' : '#6B6B6B'} />
        <Typography
          variant="medium"
          size={14}
          className={`ml-2 ${locationType === 'salon' ? 'text-black' : 'text-text-secondary'}`}
        >
          At a salon
        </Typography>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() => setLocationType('home')}
        className={`flex-1 flex-row items-center justify-center py-4 rounded-2xl border ${
          locationType === 'home' ? 'bg-[#FAF2EB] border-[#F0DDCB]' : 'bg-white border-border-color'
        }`}
      >
        <Home size={20} color={locationType === 'home' ? '#7A5A43' : '#6B6B6B'} />
        <Typography
          variant="medium"
          size={14}
          className={`ml-2 ${locationType === 'home' ? 'text-black' : 'text-text-secondary'}`}
        >
          At home
        </Typography>
      </TouchableOpacity>
    </View>
  );
};
