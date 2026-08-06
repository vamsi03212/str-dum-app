import React from 'react';
import { View, Image } from 'react-native';
import { Star } from 'lucide-react-native';
import Typography from '@/common/components/Typography';

interface FreelancerProfileHeaderProps {
  name: string;
  rating: number;
  reviewsCount: number;
  distance: string;
  isVerified: boolean;
  image: string;
}

export const FreelancerProfileHeader = ({
  name,
  rating,
  reviewsCount,
  distance,
  isVerified,
  image,
}: FreelancerProfileHeaderProps) => {
  return (
    <View className="px-6 py-6 flex-row items-center bg-white">
      <Image
        source={{ uri: image }}
        className="w-24 h-24 rounded-2xl"
        resizeMode="cover"
      />
      <View className="ml-4 flex-1">
        <Typography variant="bold" size={22} className="text-black">
          {name}
        </Typography>
        <View className="flex-row items-center mt-1">
          <Star size={14} color="#C49B7A" fill="#C49B7A" />
          <Typography variant="semibold" size={13} className="text-[#C49B7A] ml-1">
            {rating}
          </Typography>
          <Typography variant="regular" size={13} className="text-text-secondary ml-1">
            ({reviewsCount}) • {distance}
          </Typography>
        </View>
        {isVerified && (
          <View className="bg-[#E6F4EA] self-start px-2 py-0.5 rounded-md mt-2">
            <Typography variant="semibold" size={10} className="text-[#1E8E3E]">
              Verified
            </Typography>
          </View>
        )}
      </View>
    </View>
  );
};
