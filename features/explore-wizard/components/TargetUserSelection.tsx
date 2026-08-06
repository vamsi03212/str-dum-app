import React from 'react';
import { ScrollView, TouchableOpacity } from 'react-native';
import Typography from '@/common/components/Typography';
import { User, Baby, Users } from 'lucide-react-native';

import { useExploreWizardStore } from '../store/useExploreWizardStore';

export const TargetUserSelection = () => {
  const { forWho, setForWho } = useExploreWizardStore();

  const options = [
    { id: 'me', label: 'Me', icon: User },
    { id: 'kids', label: 'Kids', icon: Baby },
    { id: 'someone', label: 'Someone else', icon: Users },
  ];

  return (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false} 
      contentContainerStyle={{ gap: 12, paddingRight: 24 }}
      className="mb-6 flex-row"
    >
      {options.map((option) => {
        const Icon = option.icon;
        const isSelected = forWho === option.id;
        return (
          <TouchableOpacity
            key={option.id}
            onPress={() => setForWho(option.id as any)}
            className={`flex-row items-center justify-center px-6 py-4 rounded-2xl border ${
              isSelected ? 'bg-[#FAF2EB] border-[#F0DDCB]' : 'bg-white border-border-color'
            }`}
          >
            <Icon size={22} color={isSelected ? '#7A5A43' : '#6B6B6B'} />
            <Typography
              variant="medium"
              size={13}
              className={`ml-2 ${isSelected ? 'text-black' : 'text-text-secondary'}`}
            >
              {option.label}
            </Typography>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};
