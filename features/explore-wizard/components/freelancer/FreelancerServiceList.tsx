import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { Check } from 'lucide-react-native';
import Typography from '@/common/components/Typography';

interface Service {
  id: string;
  name: string;
  duration: string;
  price: string;
}

interface FreelancerServiceListProps {
  services: Service[];
  selectedIds: string[];
  onToggle: (id: string) => void;
}

export const FreelancerServiceList = ({
  services,
  selectedIds,
  onToggle,
}: FreelancerServiceListProps) => {
  return (
    <View className="px-6 mb-6">
      {services.map((service, index) => {
        const isSelected = selectedIds.includes(service.id);
        const isLast = index === services.length - 1;

        return (
          <TouchableOpacity
            key={service.id}
            onPress={() => onToggle(service.id)}
            activeOpacity={0.7}
            className={`flex-row items-center justify-between py-5 border-b ${
              isLast ? 'border-transparent' : 'border-border-color'
            }`}
          >
            <View className="flex-1 mr-4">
              <Typography variant="bold" size={16} className="text-black">
                {service.name}
              </Typography>
              <View className="flex-row items-center mt-1">
                <Typography variant="regular" size={13} className="text-text-secondary">
                  {service.duration}
                </Typography>
                <Typography variant="regular" size={13} className="text-[#DBD4CE] mx-1.5">
                  ·
                </Typography>
                <Typography variant="regular" size={13} className="text-text-secondary">
                  {service.price}
                </Typography>
              </View>
            </View>

            {isSelected ? (
              <View className="w-10 h-10 rounded-xl bg-white border border-[#F0DDCB] items-center justify-center">
                <Check size={20} color="#7A5A43" strokeWidth={3} />
              </View>
            ) : (
              <View className="px-5 py-2.5 rounded-xl bg-[#FAF2EB]">
                <Typography variant="semibold" size={13} className="text-black">
                  {service.name.includes('Art') ? 'Add' : 'Select'}
                </Typography>
              </View>
            )}
          </TouchableOpacity>
        );
      })}
    </View>
  );
};
