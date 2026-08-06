import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Typography from '@/common/components/Typography';

interface FreelancerTabsProps {
  tabs: string[];
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export const FreelancerTabs = ({ tabs, activeTab, onTabChange }: FreelancerTabsProps) => {
  return (
    <View className="flex-row px-6 border-b border-border-color mb-0 justify-between bg-white">
      {tabs.map((tab) => (
        <TouchableOpacity
          key={tab}
          onPress={() => onTabChange(tab)}
          className={`flex-1 items-center pb-3 border-b-2 ${
            activeTab === tab ? 'border-[#8C4A1D]' : 'border-transparent'
          }`}
        >
          <Typography
            variant={activeTab === tab ? 'bold' : 'medium'}
            size={15}
            className={activeTab === tab ? 'text-black' : 'text-text-secondary'}
          >
            {tab}
          </Typography>
        </TouchableOpacity>
      ))}
    </View>
  );
};
