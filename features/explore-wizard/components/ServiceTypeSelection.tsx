import React from 'react';
import { ScrollView, TouchableOpacity } from 'react-native';
import Typography from '@/common/components/Typography';
import { Scissors, Sparkles, Smile } from 'lucide-react-native';

import { useExploreWizardStore } from '../store/useExploreWizardStore';

export const ServiceTypeSelection = () => {
  const { serviceType, setServiceType } = useExploreWizardStore();

  const services = [
    { id: 'hair', label: 'Hair', icon: Scissors },
    { id: 'nails', label: 'Nails', icon: Sparkles },
    { id: 'barber', label: 'Barber', icon: Scissors },
    { id: 'makeup', label: 'Makeup', icon: Smile },
  ];

  return (
    <ScrollView 
      horizontal 
      showsHorizontalScrollIndicator={false} 
      contentContainerStyle={{ gap: 12, paddingRight: 24 }}
      className="mb-6 flex-row"
    >
      {services.map((service) => {
        const Icon = service.icon;
        const isSelected = serviceType === service.id;
        return (
          <TouchableOpacity
            key={service.id}
            onPress={() => setServiceType(service.id)}
            className={`w-[88px] h-[88px] items-center justify-center rounded-2xl border ${
              isSelected ? 'bg-[#FAF2EB] border-[#F0DDCB]' : 'bg-white border-border-color'
            }`}
          >
            <Icon size={24} color={isSelected ? '#7A5A43' : '#6B6B6B'} />
            <Typography
              variant="medium"
              size={11}
              className={`mt-2 text-center ${isSelected ? 'text-black' : 'text-text-secondary'}`}
            >
              {service.label}
            </Typography>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};
