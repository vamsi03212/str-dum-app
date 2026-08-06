import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import Typography from '@/common/components/Typography';
import { Sun, Moon, Sparkles } from 'lucide-react-native';
import { useExploreWizardStore } from '../store/useExploreWizardStore';

const times = [
  { id: 'morning', title: 'Morning', subtitle: '09:00 - 12:00', icon: Sun, iconColor: '#6B6B6B' },
  { id: 'afternoon', title: 'Afternoon', subtitle: '12:00 - 17:00', icon: Sun, iconColor: '#D97706' },
  { id: 'evening', title: 'Evening', subtitle: '17:00 - 20:00', icon: Moon, iconColor: '#6B6B6B' },
  { id: 'flexible', title: 'I\'m flexible', subtitle: 'Show me the best\navailable time', icon: Sparkles, iconColor: '#6B6B6B' },
];

export const TimeSelection = () => {
  const { selectedTimes, toggleSelectedTime, selectedDate } = useExploreWizardStore();

  const now = new Date();
  const todayFormatted = `${now.getDate()} ${now.toLocaleDateString('en-GB', { month: 'short' })}`;
  const isToday = selectedDate === todayFormatted;

  return (
    <View className="flex-row flex-wrap justify-between gap-y-4 mb-6">
      {times.map((timeOption) => {
        const Icon = timeOption.icon;
        const isSelected = selectedTimes.includes(timeOption.id);
        
        let isEnabled = true;
        if (isToday) {
          const currentHour = now.getHours();
          if (timeOption.id === 'morning') isEnabled = currentHour < 12;
          else if (timeOption.id === 'afternoon') isEnabled = currentHour < 17;
          else if (timeOption.id === 'evening') isEnabled = currentHour < 20;
        }

        return (
          <TouchableOpacity
            key={timeOption.id}
            disabled={!isEnabled}
            onPress={() => toggleSelectedTime(timeOption.id)}
            className={`w-[48%] flex-row items-center p-4 rounded-2xl border ${
              isSelected ? 'bg-[#FAF2EB] border-[#F0DDCB]' : 'bg-white border-border-color'
            } ${!isEnabled ? 'bg-gray-50 border-gray-100 opacity-40' : ''}`}
          >
            <View className="mr-3">
              <Icon size={24} color={isSelected ? '#7A5A43' : timeOption.iconColor} />
            </View>
            <View className="flex-1">
              <Typography
                variant={isSelected ? 'semibold' : 'medium'}
                size={13}
                color={isSelected ? '#0B0B0B' : '#0B0B0B'}
              >
                {timeOption.title}
              </Typography>
              <Typography
                variant="regular"
                size={11}
                color={isSelected ? '#7A5A43' : '#6B6B6B'}
                className="mt-0.5 leading-tight"
              >
                {timeOption.subtitle}
              </Typography>
            </View>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
