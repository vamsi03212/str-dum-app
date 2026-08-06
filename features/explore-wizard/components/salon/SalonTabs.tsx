import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Typography from '@/common/components/Typography';

interface SalonTabsProps {
  tabs: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const SalonTabs = ({ tabs, activeTab, onTabChange }: SalonTabsProps) => {
  return (
    <View className="flex-row px-6 border-b border-[#E5E5E5] mb-6 justify-between ">
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab}
          onPress={() => onTabChange(tab)}
          className={`flex-1 items-center pb-3 border-b-2 ${activeTab === tab ? 'border-[#8C4A1D]' : 'border-transparent'
            }`}
        >
          <Typography
            variant={activeTab === tab ? 'bold' : 'medium'}
            size={14}
            className={activeTab === tab ? 'text-black' : 'text-text-secondary'}
          >
            {tab}
          </Typography>
        </TouchableOpacity>
      ))}
    </View>
  );
};
