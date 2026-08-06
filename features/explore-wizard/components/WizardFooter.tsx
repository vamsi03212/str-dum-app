import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Typography from '@/common/components/Typography';
import { ChevronRight } from 'lucide-react-native';

interface WizardFooterProps {
  pointsText: string;
  onPress: () => void;
}

export const WizardFooter = ({ pointsText, onPress }: WizardFooterProps) => {
  return (
    <View>
      {/* <TouchableOpacity className="flex-row items-center justify-between bg-[#FAF2EB] rounded-2xl p-4 mb-4 border border-[#F0DDCB]">
        <View>
          <Typography variant="semibold" size={14} className="text-[#7A5A43]">
            Stryk Points
          </Typography>
          <Typography variant="medium" size={16} className="text-black mt-0.5">
            {pointsText}
          </Typography>
        </View>
        <ChevronRight size={20} color="#7A5A43" />
      </TouchableOpacity> */}

      <TouchableOpacity
        style={{ backgroundColor: '#0B0B0B', height: 45 }}
        className="items-center justify-center rounded-2xl"
        activeOpacity={0.8}
        onPress={onPress}
      >
        <Typography variant="semibold" size={16} color="#FFFFFF">
          Continue
        </Typography>
      </TouchableOpacity>
    </View>
  );
};
