import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Typography from '@/common/components/Typography';
import { MapPin } from 'lucide-react-native';

import { useExploreWizardStore } from '../store/useExploreWizardStore';

interface LocationInputProps {
  onActionPress?: () => void;
}

export const LocationInput = ({ onActionPress }: LocationInputProps) => {
  const { location, latitude } = useExploreWizardStore();

  const hasLocation = !!latitude;

  return (
    <TouchableOpacity onPress={onActionPress} className="bg-white rounded-2xl border border-border-color p-4 mb-6">
      <View className="flex-row items-center justify-between">
        <View className="flex-row items-center flex-1">
          <View className="bg-[#FAF2EB] p-2 rounded-lg mr-3">
            <MapPin size={18} color="#7A5A43" />
          </View>
          <View className="flex-1 pr-2">
            <Typography variant="medium" size={14} className="text-black" numberOfLines={1}>
              {hasLocation ? location : 'Use my location'}
            </Typography>
            {hasLocation && (
              <Typography variant="regular" size={11} className="text-text-secondary" numberOfLines={1}>
                Current address updated
              </Typography>
            )}
          </View>
        </View>
        
        <Typography variant="medium" size={13} className="text-black underline">
          Change
        </Typography>
      </View>
    </TouchableOpacity>
  );
};
