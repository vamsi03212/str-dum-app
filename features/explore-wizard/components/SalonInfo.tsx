import React from 'react';
import { View } from 'react-native';
import { Star, MapPin } from 'lucide-react-native';
import Typography from '@/common/components/Typography';

interface SalonInfoProps {
  name: string;
  rating: string;
  reviews: string;
  hours: string;
  address: string;
  tags: string[];
  availability: string;
}

export const SalonInfo = ({ name, rating, reviews, hours, address, tags, availability }: SalonInfoProps) => {
  return (
    <View className="px-6 pt-6">
      <Typography variant="bold" size={24} className="text-black mb-2">
        {name}
      </Typography>

      <View className="flex-row items-center mb-2">
        <Star size={14} color="#E8A020" fill="#E8A020" />
        <Typography variant="semibold" size={14} className="text-black ml-1.5">
          {rating}
        </Typography>
        <Typography variant="regular" size={14} className="text-text-secondary ml-1">
          ({reviews})
        </Typography>
        <Typography variant="regular" size={14} className="text-[#C4B4A4] mx-2">·</Typography>
        <Typography variant="regular" size={14} className="text-text-secondary">
          {hours}
        </Typography>
      </View>

      <View className="flex-row items-center mb-4">
        <MapPin size={14} color="#6B6B6B" />
        <Typography variant="regular" size={13} className="text-text-secondary ml-1.5">
          {address}
        </Typography>
      </View>

      <View className="flex-row flex-wrap mb-4">
        {[...new Set(tags)].map((tag, idx) => (
          <View
            key={`${tag}-${idx}`}
            className="px-3 py-1 rounded-full bg-[#FAF2EB] border border-[#F0DDCB] mr-2 mb-2"
          >
            <Typography variant="medium" size={12} className="text-[#6B5740]">
              {tag}
            </Typography>
          </View>
        ))}
      </View>

      <View className="flex-row items-center mb-6">
        <View className="w-2 h-2 rounded-full bg-[#2E7D52] mr-2" />
        <Typography variant="semibold" size={13} className="text-[#2E7D52]">
          {availability}
        </Typography>
      </View>

      {/* <View className="h-px bg-border-color -mx-6 mb-6" /> */}
    </View>
  );
};
